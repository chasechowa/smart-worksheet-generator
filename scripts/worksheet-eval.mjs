// node scripts/worksheet-eval.mjs [--live] [--level=B2] project.json article.txt ...
// Offline by default. One live worksheet per input. Results stay outside dist.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { createServer, loadEnv } from 'vite';

const args = process.argv.slice(2);
const live = args.includes('--live');
const files = args.filter(x=>!x.startsWith('--'));
const level = args.find(x=>x.startsWith('--level='))?.slice(8);
if (!files.length || (level && !/^(A1|A2|B1|B2|C1)$/.test(level))) throw Error('Supply JSON or TXT paths and an optional --level=B2');
const key = live && loadEnv('production',process.cwd(),'DEEPSEEK_API_KEY').DEEPSEEK_API_KEY?.trim();
if (live && !key) throw Error('DEEPSEEK_API_KEY missing. No requests sent.');
const dir = join('.worksheet-eval',String(Date.now()));
mkdirSync(dir,{recursive:true});
console.log(live?'DSF':'Offline',dir);
const vite = await createServer({server:{middlewareMode:true,hmr:false},appType:'custom'});
const originalFetch = globalThis.fetch;
const terms = text=>new Set((String(text).toLowerCase().match(/[a-z]{4,}/g)||[])
  .filter(t=>!['that','they','this','their','have','from','with','which','than','what','them','more','would','when','were','will','about','because','people'].includes(t)));
let calls = 0;
try {
  const {generateSectionedWorksheet,buildMCBatchPrompt} = await vite.ssrLoadModule('/services/aiService.ts');
  const {validateWorksheet} = await vite.ssrLoadModule('/services/validatorService.ts');
  const model='deepseek-v4-flash';
  // Send the app's unmodified request body directly to the provider, no browser or proxy.
  globalThis.fetch = async (_,init)=>{
    if (!live || JSON.parse(init.body).model!==model) throw Error('Unexpected request');
    calls++;
    return originalFetch('https://api.deepseek.com/chat/completions',{
      method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
      body:init.body,signal:AbortSignal.timeout(120000),redirect:'error'
    });
  };
  for (const [index,file] of files.entries()) {
    const raw=readFileSync(file,'utf8').replace(/^\uFEFF/,'');
    const input=/\.json$/i.test(file)?JSON.parse(raw):{articleText:raw};
    const article=input.articleText?.trim();
    if(!article) throw Error('Missing articleText in '+basename(file));
    const difficulty=level||input.difficulty||'B2';
    const prompts=[[1,5],[6,10]].map(([a,b])=>buildMCBatchPrompt(article,difficulty,a,b));
    const save = obj=>writeFileSync(join(dir,index+'.json'),JSON.stringify(obj,null,2));
    calls=0;
    const start=Date.now();
    let data=input.worksheets?.at(-1);
    if (live) {
      try {
        data=await generateSectionedWorksheet(article,difficulty,{provider:'deepseek',apiKey:key,model,enabled:true},
          undefined,{summary:true,mc:true,syntaxDeconstruction:false,sentenceInsertion:false,
            writing_expansion:false,writing_keywords:false,writing_qa:false,writing_critical:false});
      } catch(err) {
        console.error(index,'generation failed',String(err.message).replaceAll(key,'[redacted]').slice(0,180));
        process.exitCode=1;
        break;
      }
    }
    const ms=live?Date.now()-start:null;
    const base={articleText:article,difficulty,prompts,live,calls,ms};
    if(!data){ save(base); console.log(index,basename(file),'prompt check only');continue; }
    const result=validateWorksheet(data,article,difficulty,{randomizeAnswerDistribution:live});
    const w=live?result.data:data;
    const mc=w.multipleChoice||[], gaps=w.summary?.blanks||[];
    const errors=result.issues.filter(i=>i.severity==='error' && ['mc','summary','keys'].includes(i.section));
    const q10=mc.find(q=>q.id==='q10');
    const flags=[];
    for(const q of mc.slice(0,9)){
      const answer=q.options['ABCD'.indexOf(q.answer)]||'';
      if(answer.split(/\s+/).length>=5 && article.toLowerCase().includes(answer.toLowerCase()) && q.type==='Inference') flags.push(q.id+' verbatim');
      const target=terms(answer);
      for(const other of mc.slice(0,9)) {
        if(other===q)continue;
        const pair=difficulty==='B2'?['q6','q7']:difficulty==='C1'?['q4','q5']:[];
        if(pair.includes(q.id)&&pair.includes(other.id))continue;
        for(const [j,option] of other.options.entries()){
          const shared=[...terms(option)].filter(t=>target.has(t));
          if(shared.length>=3 && shared.length/target.size>=0.55)
            flags.push(other.id+'ABCD'[j]+' → '+q.id+': '+shared.join(' '));
        }
      }
    }
    const metrics={ms,calls,gaps:gaps.length,mc:mc.length,q10:q10?.options.length,
      key:w.keys?.mc?.q10,errors:errors.length,flags};
    save({...base,worksheets:[w],metrics,errors});
    console.log(index,basename(file),JSON.stringify(metrics));
    if(live && (errors.length||mc.length!==10||gaps.length!==5||q10?.options.length!==6))process.exitCode=1;
  }
} finally {
  globalThis.fetch=originalFetch;
  await vite.close();
}

# PROJECT STATUS — Smart Worksheet Generator

最后更新：**2027-01-02**

## 0. 分工锁（每次开工前更新）

完整规则见 **`SKILL.md`**；本对话归属 **LOGIC-PDF**（出题逻辑 + PDF 版式），另一个对话归属 **UI**（工作台整体界面）。

| 流 | 状态 | 会话 | 开始时间 | 正在改的文件 |
| --- | --- | --- | --- | --- |
| UI | idle（生产已上线 `427bad9d`） | UI 对话（`ui/overhaul` 已合并进 `main`） | 2026-11-02T17:05+08:00 | 已释放。light/dark 主题 + 自托管 Tailwind 已合并 `main` 并生产部署；`ui/overhaul` 与 `main` 同点 `41d276f` |
| LOGIC-PDF | idle | — | — | — |
| DEPLOY | idle | — | — | — |

- 改共享文件（`App.tsx`、`index.html`、`package.json`、文档）前，先把自己的行设为 `active` 并列出文件；完成后改回 `idle`。
- 对方 `active` 且列出了同一文件时不要动；锁超过 4 小时可接管，但要在日志写明“接管”。
- UI 流在独立 worktree `../smart-worksheet-generator-ui`（分支 `ui/overhaul`）工作，只能 preview 部署（`--branch ui/overhaul`）；生产部署（`--branch main`）归 LOGIC-PDF。
- UI worktree 已创建：`D:/CLAUDEPROJECTS/阅读出题/smart-worksheet-generator-ui`（分支 `ui/overhaul`，依赖已安装，可直接打开）。

## 1. 当前状态

生产 d8ba44c0 源码 e6c7bfc 已推送，回滚 f982300，index-Co5hSkth.js。写作 A/B 先配原文关系再拆句，2–3 个连接词，关键词带任务。最终 A1–C1 每级一套，续写估评 69.2 → 78.4，关键词 80.4 → 82.4。仍需检查 A2 跨组信息、B1 弱转折和范文长度。

上版 8419afdb 源码 4680d31 回滚 b2aa7d5 index-Be9AnXdA.js，见 MCQ_RETEST.md。短语边界、证据单变量与 Q10 细节预留，B2 同文 84 → 85.6。

5cbf3b5 已推送，待验证：node scripts/worksheet-eval.mjs [--live] [--level=B2] <JSON或TXT路径...>。离线只查历史卷及取材。live 从环境或 .env.local 读 DEEPSEEK_API_KEY，Node 直连 DSF，用站点分段生成和校验，结果在 .worksheet-eval/。重叠仅提示，按 CLASSROOM_REVIEW.md 复核。取材优先实测结果，保留完整推断线索。真实 DSF B2 代码直连四轮 16 套，报告见 DSF_REVIEW.md。上版 363db9e6 源码 e16d009 回滚 c6ee008 index-LoPGOFOd.js。

此前生产 7d81189f，源码 0ecdaad 已同步 GitHub main，回滚 258d90b，index-N15Vppte.js。课堂 MCQ 分级样例、取材与证据候选，今后用 CLASSROOM_REVIEW.md 复评（Usership 84）。

此前生产 e8f3e1e2，源码 ff75a3b 已推送，回滚 ed8b52b，index-ClCRGzR5.js，A1/A2/B1/B2/C1 的 Q9/7/8/9/8 可用事实题替代词汇题，兼容校验与单题重生。强调证据边界和同主题干扰项。Summary、Q10、DSF 不变。

此前生产 8473ec4a，源码 04cb6a0，回滚 7ef0645，GitHub 恢复，已同步 main（含上轮全部提交）。index-CpxQPaVR.js，Q1–9 共享取材提示，B2 Q7/C1 Q5 固定中性题干，分级干扰项及词义。Summary、Q10、DSF 不变。

此前生产 1184e4da，源码 e7a6c2e，基线 82570d8，GitHub 首轮连接超时，交接前核对 origin/main。index-DpwnUR_T.js。新卷摘要 A1/A2 单词、B1–C1 最多两词，过长答案还原后本地重选。忠实原文、适配推断、单一主张证据对。Q10、DSF 不变。

此前生产 0a68c751，源码 61f3f6f 已推送，回滚 665f7a7，index-DWBmYaqv.js。A1–C1 核心段落摘要，目标分别 35–50 / 45–65 / 65–90 / 90–120 / 100–135 词，取消强制跨段换空，单选唯一性与证据完整性提示。DSF、Q10、请求数不变。

此前生产 187c90ff，源码 f7da139 已推送，回滚 b8b6fee，index-B5Umwir0.js，A1–C1 分级干扰项、跨批次保留取材、完整引文和摘要密集空再分配。DSF、Q10 规则不变。

此前生产 63be7a51，源码 99e32d6，已推送 main，index-DQv0lVV0.js，摘要选空按内容与间距排序，连续编号恢复段落，B2 证据对移至中后段。

此前生产 `da8bfb59`，源码 `a45bd9d`，JS `index-Bc-D1-sO.js`。A1–C1 标签式摘要抽取、分级示范与段落取材、Q10 三主旨两真实细节一歪曲项，长度仅提示。模型配置未变，正常 Summary + MC 三路并行。以下历史。

生产 `1f3ec82d` / `e7aa363` / `index-DTo8uATC.js`。第二批优先返回 proseSummary，兼容内嵌 Q10。缺失时单独补一次。旧标注不再阻断。以下历史。

生产 `74a1592a`，源码 `4c841a2`，JS `index-CY4mIOi9.js`。A1–C1 新卷 Q10 固定六选三（2/1/0），沿用第二批请求，旧卷四选一兼容。优化 Q1–9 分段取材和 Summary 重复宾语。以下为历史版本。

本地及 GitHub `dadeb78` 支持 A1–C1。Summary 与两批 MC 并行，无 B2 前置分析，无教学质量自动打回。保留 API 异常恢复和手动重生。摘要答案不截断，部分生成提示缺项。已上线。

`comprequiz.chao.asia` 现运行 A1–C1 版本 `be082632`（source `6a360ec`；JS `index-FBlSZZM5.js`），包含 light/dark 主题、自托管 Tailwind（去 CDN）、试卷/打印固定白纸黑字与移动端抽屉；出题能力详见 §4、§6。以下保留此前版本的修复记录：Answer Key 按 `visibleSections` 过滤、Keywords 参考答案、Q&A/Critical 完整答案、答案键随机散布、Sentence Insertion 歧义防护、单题重生与 Undo、B2 质量边界、B2 校验元数据规范化、MCQ 生成速度恢复、干扰项与正确答案词数差 ≤2、TOEFL 式 Sentence Insertion（默认关闭，A2–C1，每份 2 题）、Summary 恰好 5 个空、B2 生成不硬失败。个人工作台已从本仓库移出，恢复单入口 Vite 配置。

**用户纠正：个人工作台必须是独立网站，先只在本地开发；等用户给独立地址后再用 CF 部署。不得再次将工作台发布到本项目。**

**UI 分支 `ui/overhaul`（未上线，仅 worktree + preview）**：已加入 **light / dark 双主题** 与**自托管 Tailwind**。主题只作用于工作台外壳（`[data-theme]` + `.swg-chrome` 作用域），试卷纸张、打印与 HTML/PDF 导出固定为白纸黑字：`.swg-paper-frame` 重新锚定 `color-scheme: light`，`@media print` 强制白底黑字，导出文档不含 `app.css`/主题变量，并有 `components/__tests__/themeIsolation.test.tsx` 守住这三条。应用不再从 `cdn.tailwindcss.com` / cdnjs 取 Tailwind 与 Font Awesome，改为 `npm run build:appcss` 生成 `public/app-tailwind.css` + 内联 SVG 图标（本机网络对两个 CDN 均不可达时，旧版整站无样式）。

**2026-12-24 文档交付（未改产品代码、未部署）**：新增 `SmartWorksheetGenerator_当前版本近况_2026-12-24.html`（SWG 单项目的版本近况、8 类内容、AI 工作流、验证证据与版本演进；其他项目内容已移除），新增 `SmartWorksheetGenerator_创新奖申报_2026-12-24.docx`（参考模联创新奖稿的结构与简洁度，按“项目概况—实施与功能创新—实际改变与影响力—结语—附件”撰写，仅写 SWG）；三项目混合稿 `AI英语教学工作流_创新奖申报梳理_2026-12-24.docx` 与 `build_award_doc.py` 已删除。`launch-screenshots/PRESENTATION.html` 修正过期口径（3 类 AI 接入、8 类生成内容、278 项测试、0 CDN、纯 Web），并链接到新近况页。复核 `npm test` **278/278**、线上 `427bad9d` / `index-DYNw8tX3.js`、CDN 引用 0。

## 2. 项目与运行环境

- 仓库：`chasechowa/smart-worksheet-generator`，分支 `main`。
- 离线备份（2026-10-31）：`D:/CLAUDEPROJECTS/阅读出题/backups/2026-10-31` 与 `%USERPROFILE%/OneDrive/SWG-backup-2026-10-31`；含完整 Git bundle（`main` + `ui/overhaul`）、源码 zip、当前 dist、UI 未提交补丁和 `RESTORE.md`。
- React 19 + TypeScript + Vite + Tailwind，纯 Web。
- 出题存储：localStorage `worksheet_projects`；AI 配置 `vocabforge_ai_keys`。
- Worker：`worker/api-proxy.js`、`worker/wrangler.toml`，`smart-worksheet-proxy`。
- 工作台独立目录：`D:/ChatGPT/WorkingInterface`，不在本仓库内；拥有自己的 package.json、锁文件、src、构建、说明与状态文档。
- 工作台本地地址：`http://127.0.0.1:3100/`；没有绑定域名和 CF 项目，也不推送到本出题仓库。

## 3. 部署约定

- CF Pages `smart-worksheet-generator` → `comprequiz.chao.asia`。
- Git Provider = No，Git push 不会部署。
- 本项目发布命令：`npm run build`，然后 `npx wrangler pages deploy dist --project-name smart-worksheet-generator --branch main`。
- CF Account ID：`23104164c8b023e09beff37879e305f4`；Wrangler 已登录。
- 同工作树有其他代理时，不并发重建 dist 或部署。
- 2026-09-10 曾发现其他 Claude 进程，采用 CF 历史回滚及独立验证输出目录，没有重建共享 dist 或重新上传。
- 发布前**必须重新 `npm run build`**，并确认产物是单入口纯出题（`dist/` 内无 `workbench.html`）。最近一次：2026-11-02 重新构建后发布 `427bad9d`（产物 `index-DYNw8tX3.js`）。
- **用户口径（2026-11-02 起）**：改完经用户确认说“发了／发／上生产”= 直接上生产，不再只停在 preview；执行后在此文件注明“用户指令越界（用户确认上线）”。未说“发了”时 UI 只发 `--branch ui/overhaul`。

## 4. 当前线上版本

- 生产 canonical deployment：`427bad9d`（source `41d276f`，**light/dark 主题 + 自托管 Tailwind（去 CDN）** + 试卷/PDF/打印固定白纸黑字 + 移动端抽屉；此前能力全部保留：Answer Key 板块过滤 + Keywords model paragraph + Q&A/Critical 完整答案 + 标题生成 + 分连接词 model answer + 文章库修复 + Sentence Expansion 适配式分级 + continuation 证明 + 单一分句 + 答案键随机散布 + Sentence Insertion 歧义防护 + 单题重生 + B2 质量边界收紧 + 槽位元数据规范化 + 纯出题 + B2 优雅降级 + 5 空保证 + MCQ 词数对齐 + 速度恢复）。
- 主站 JS：`assets/index-DYNw8tX3.js`（CSS `assets/index-D2t2zZ1z.css` + `app-tailwind.css` + `theme-bootstrap.js`）。已核验 `comprequiz.chao.asia`（`no-cache` + 随机参数）返回新产物、`index.html` 不再含 `cdn.tailwindcss.com` / cdnjs（各 0 次）；上一版 `022d2fb2`（JS `index-CyGLruc2.js`）、`12cbfe3a`（JS `index-Cnlmyvj7.js`）。
- `/workbench.html` 与带新查询参数的 `/workbench` 已返回原出题应用（SPA 回退），不是工作台。
- 裸 `/workbench` 在 2026-09-10 探测仍命中旧缓存；精确 URL 缓存清除 API 返回 10000 Authentication error（现有 OAuth 缺少权限）。生产回滚已独立核实成功，旧缓存需刷新/过期。
- 错误历史部署 `484f6bf7`、`e1b25309` 已不作为生产版本，但历史预览仍保留。自动审批拒绝永久删除历史记录，已采用安全回滚完成线上恢复，不再尝试删除。

### 4.1 UI 预览部署（只 `--branch ui/overhaul`，不碰生产）

- 本次 preview deployment：`1dabba31`（source `6aeda95`，分支 `ui/overhaul`）。
- 部署 URL：`https://1dabba31.smart-worksheet-generator.pages.dev`；分支别名：`https://ui-overhaul.smart-worksheet-generator.pages.dev`。
- 产物：JS `assets/index-DYNw8tX3.js`、`assets/index-D2t2zZ1z.css`、`app-tailwind.css`、`theme-bootstrap.js`、`favicon.svg`。
- 已核验：两个 URL 均 HTTP 200；1440/390 × 亮/暗、抽屉、打印（暗色→白纸）全部通过，0 console/page error、0 外部请求，主题跨刷新保持。

## 5. Git 状态

- `9cd3923` 基线、`a45bd9d` 功能均已推送；旧生产 `1f3ec82d`。

- e7aa363 已推送。

- `4c841a2` 已推送，回滚 `c4889c8`，前版 CF `be082632`。

- 2026-12-31 main 基线 `8db3abb`，功能 `dadeb78`，已推送。

- 2026-12-24 文档提交 `dcf132f`（SWG 单项目收敛）及此前的 `37f9024` 已推送，`main` 与 `origin/main` 同步（最新 HEAD 以 `git log` 为准）。
- 本次移除 workbench/、workbench.html、WORKBENCH_PLAN.md，并恢复 vite.config.ts 单入口；复制文件已逐一验证。
- 2026-10-28 曾修正上游跟踪：`main` 原误跟 `origin/master`，现为 `origin/main`；`abc7291..18f9fc9` 已推送。
- `.claude/` 未跟踪，绝不可暂存或输出其凭据内容。

## 6. 出题功能与配置

- **B2 槽位元数据规范化（2026-10-28）**：`type` / `cognitiveLevel` / `scope` 统一按忽略大小写、空格、斜杠的规则规范化（`Inference`→`inference`、`Structure/Function/Synthesis`→`Structure / Function / Synthesis`、`Whole Text`→`whole-text`）。槽位表只有一份（`validators/mcValidator.ts` 的 `B2_MC_SLOT_RULES`），生成侧与校验侧共用；生成后仍与蓝图不符的元数据自动对齐并记 warning，不再作为 error 阻断出题。
- **答案键变化（2026-10-28）**：整卷生成时先把 A/B/C/D 平衡到单字母 ≤3，再随机散布正确项位置（选项与答案一起旋转，distractor 元数据同步重映射）；同一文章重生成不会得到同一串答案。单题重生不触发散布，避免改动其他题。
- **Answer Key 只显示已生成板块（2026-10-31）**：答案页按 `visibleSections` 过滤，未勾选的 Summary/MC/Sentence Insertion/Syntax 不再渲染空白 “ANSWERS” 标签；即使板块可见但无答案内容，也不渲染标题。
- **Q&A / Critical Thinking 答案（2026-10-31）**：`keys.qa` 必须是 4 条完整 2–3 句模型答案，禁止 `q1` 这类题目 ID；`keys.critical` 必须是 3–5 句完整答案。生成后 `findWritingKeyProblems` 检查数量、占位符、词数（QA ≥12 词，critical ≥20 词），不合格追加 RETRY CORRECTION 重写一次；`validateWriting` 对缺失/过短给 warning。
- **Keywords 参考答案（2026-10-31）**：B. Keywords 现在附带一段 3–5 句 model paragraph（`keys.keywords`），必须自然使用全部 5 个关键词；缺段或漏词会触发一次重写，校验给 warning。页面在关键词词条下方显示 “Model paragraph”。
- **Worksheet 标题（2026-10-31）**：标题不再依赖 Summary 板块。生成时先看文章第一行：≤12 词、非问句/长句 → 直接当标题（如 “The Rise of Usership”）；第一行不像标题且未勾选 Summary 时，用一个短请求生成 3-8 词标题；Summary 返回的标题仍然优先。解析顺序：Summary title → generated title → 第一行 → “Untitled Worksheet”。
- **文章库与生成项目（2026-10-31）**：Save Article 按文本去重——同一篇文本再次保存会更新原条目，换成新文本则新建 article 条目（不再覆盖上一篇）；生成永远新建 worksheet 项目，不会把源 article 改成 worksheet，也不会覆盖旧测试。文章与生成结果都存 localStorage `worksheet_projects`，ProjectPanel 按 Articles/Projects 分组展示，因此同一篇文章可以反复选中、生成多套题。
- **Sentence Expansion 分连接词答案（2026-10-31）**：`continuations` 的每条 continuation 都渲染成一条独立 model answer（connector 标签 + fact + connector + continuation；`however/therefore/as a result/instead` 等连接副词自动另起一句）。题面改为 “Choose ONE conjunction and continue the fact…”。生成提示词要求 sampleAnswer 只用一个 connector；`findExpansionContinuationProblems` 会拒绝使用两个以上 offered connector 的 sampleAnswer。没有 `continuations` 的旧数据回退到 `keys.expansion`。
- **Sentence Expansion 单一分句（2026-10-31）**：`fact` 必须是一个独立分句（B2 ≤18 词），不得包含 and/but/so/or/yet/while/because/although/though/unless 等连接或结果/转折/原因/条件从句，也不得包含本题提供的连接词。生成后 `findInvalidExpansionIds` 命中即追加 RETRY CORRECTION 重写一次；`validateWriting` 对残留问题给出 “nothing to expand” warning。connectors 要求 3 个不同逻辑类型，`sampleAnswer` 必须新增一个不在 fact 里的从句。
- **Sentence Expansion 难度分层（2026-10-31）**：`EXPANSION_LEVEL_RULES` 只给软目标——A2 fact 6-16 / B1 8-18 / B2 10-22 / C1 12-26 词，以及 continuation 词数带、语法复杂度和“逻辑功能菜单”（A2 addition/contrast/cause/result/time；B2 增加 concession/qualification/alternative；C1 再增加 extent/hypothetical）。连接词**不再用白名单硬卡**：提示词写明 menu, not a whitelist，模型按 fact 选最自然的 3 个；B2 用 C1 的连接词也不会被拒。为证明“接得上”，每题必须返回 `continuations`（每个 connector 一条新从句）；缺一条、与 connector 不匹配或只有一两个词，会触发重写并给 warning。只有词数明显偏离软目标才 warning，不阻断。
- **Sentence Insertion 歧义防护（2026-10-28）**：提示词禁止以裸回指（Such/This/These/That/It/They）开头并放在 [1]，要求 therefore/thus/consequently 类结论句放 [4]，并要求逐位置自检、在 explanation 中引用锚点；`validateSentenceInsertion` 对“回指在 [1]”和“结论句不在 [4]”给出 warning。
- **单题重生（2026-10-28）**：编辑视图每题标题右侧 `↻ Regenerate`。`regenerateMCQuestion` 复用该槽位的批量提示词并追加改进指令，保持原槽位（B2 用固定蓝图；其他级别沿用原 `type/level/scope`）；候选必须通过结构、槽位、证据、干扰项 rationale、词数 ±2、题干去重检查，最多 3 次，失败不动原题；成功后就地替换并更新 `keys.mc`，界面显示提示与一步 Undo。打印/PDF/交互视图不显示该按钮。
- **单题重生不改动其他题**：重生后的校验传入 `{ fixAnswerDistribution: false }`，避免为平衡 A/B/C/D 而轮换其他题目的选项与答案。
- **B2 质量边界（2026-10-28）**：Q2 禁止数字/百分比/统计口径（生成侧硬重试 + 校验 warning）；干扰项禁止 always/never/only/all/completely/prove 等绝对化或离题表述；Q7 四条引文长度相近（±2 词），且错误引文不得也支持同一主张；Q8 题干必须引用或点名具体语言信号，不允许通用 "author's attitude" 问法。
- B2 共享文章证据地图；Summary **保证恰好 5 个空**（`ensureFiveBlanks`：模型给不够时，从原文中逐字可查的短语里机械补空，长短语优先、再单词，去重且 ≤maxBlankWords）；MCQ 固定十题蓝图。
- **MCQ 干扰项词数对齐**：每个干扰项与正确答案的词数差 ≤ 2（所有级别，提示词 + 校验警告）。重试预算：A2/B1/C1 **不因长度重试**（保持原速度）；B2 长度问题最多 1 轮，第 2 轮只用于 B2 槽位/证据硬失败。合并回归批次时 id 归一化（trim + 小写，输出 qN）；生成时先剥离选项前缀并规范化答案再计数。
- **生成不再硬失败**：证据地图 / Summary / MC 重试用尽后返回 best-effort（问题以警告呈现），不再整份丢弃。
- DeepSeek 默认 `deepseek-v4-pro`，可选 `deepseek-v4-flash`、`deepseek-v4-flash-vision-exp`；旧 ID 自动修复。生成关闭 thinking，max_tokens 32k。
- 代理顺序：用户自定义 → `https://api.comprequiz.chao.asia` → `https://smart-worksheet-proxy.saberking8.workers.dev` → 直连。

## 7. 本次验证

- 297/297、tsc、build 通过。模拟 Edge 互动、导出 HTML 2/2，A4 PDF 生成。线上 HTTP 200，五级可见，无页面错误。真实 DSF 质量速度待测。

- 290/290、tsc、build、模拟 Edge HTML/PDF 通过。用户样本仅剩真实缺题，补题副本无相关错误。未调用真实 DSF。

- Q10 287/287、tsc、build 通过。本地模拟 Edge 互动与 HTML 导出 2/2，A4 PDF 输出；线上 HTTP 200 资源一致，未调用真实 DSF。

- 2026-12-31 285/285、类型检查、构建 `index-FBlSZZM5.js` 通过。Edge 模拟 A1 部分失败保留 5/10 MC 并提示。正式站 Edge HTTP 200，已选择 A1，无控制台错误。未实测真实 DSF、导出。以下为历史记录。

- 出题项目：**195/195** 测试通过；`npx tsc --noEmit` 无错误；`npm run build` 通过（产物 `index-BTGkjgfy.js`）。
- MCQ 长度相关共 17 条测试（词数助手、校验警告、生成检查、前缀/答案归一化、按 id 合并）；未做真实 API 生成验证。
- 独立工作台：11/11 测试、TypeScript 检查和独立生产构建通过；本地首页与组件编译 HTTP 200。
- 未运行浏览器交互/截图测试。
- 2026-10-28 接手复核：`npm test` **195/195**、`npx tsc --noEmit` 无错、`npm run build` 复现 `index-BTGkjgfy.js`；CF 部署 `469c0e86`（Production/main）双 URL 核验一致。未做真实 API 出题与浏览器交互验证。
- 2026-10-28 B2 校验修复：**199/199**、`tsc --noEmit` 无错、构建 `index-BJ2aUbgQ.js`；新增 4 条回归测试（修复前 3 条失败）锁定大写/空格/斜杠变体与真实错位。未做真实 API 出题验证。
- 2026-10-28 单题重生 + B2 质量收紧：**215/215**、`tsc --noEmit` 无错、构建 `index-BhTUSz4H.js`；新增 16 条测试（Q2 两态、提示词规则、单题 prompt/验收/重试、按钮仅编辑态、重生不轮换其他题、拒绝原题干）。未做真实 API 重生验证。
- 2026-10-28 插入题歧义修复：**219/219**、`tsc --noEmit` 无错、构建 `index-CXrCC6ec.js`；新增 5 条测试（裸回指在 [1]、结论句在 [3]、结论句在 [4] 不报警、提示词规则）。未做真实 API 出题验证。
- 2026-10-28 答案键修复：**222/222**、`tsc --noEmit` 无错、构建 `index-aa2fPlIX.js`；新增 3 条测试（同一原始键两次散布结果不同、分布仍 ≤3、提示词要求答案位置分散）。未做真实 API 出题验证。
- 2026-10-31 Sentence Expansion 修复：**229/229**、`tsc --noEmit` 无错、构建 `index-zsXRsRz_.js`；新增 8 条测试（单分句、结果/转折/并列/已提供连接词四类坏例、批量 id、校验 warning、提示词规则）。未做真实 API 出题验证。
- 2026-10-31 Sentence Expansion 难度分层：**238/238**、`tsc --noEmit` 无错、构建 `index-Db6h2QOZ.js`；新增 9 条测试（四档词数带、越级连接词、连接词数量、A2/B2/C1 提示词池）。未做真实 API 出题验证。
- 2026-10-31 Sentence Expansion 适配式分级：**237/237**、`tsc --noEmit` 无错、构建 `index-DpciWQ_U.js`；测试覆盖软词数目标、逻辑功能菜单、continuations 缺失/错配/过短、提示词声明非白名单。未做真实 API 出题验证。
- 2026-10-31 文章库修复：**243/243**、`tsc --noEmit` 无错、构建 `index-CtTZgqBo.js`；新增 6 条测试（新文章、同文更新、不同文新建、worksheet 独立、无源文章、实时 article 文本）+ Playwright 实测连存 3 篇得到 3 个 article 条目。未做真实 API 出题验证。
- 2026-10-31 分连接词 model answer：**246/246**、`tsc --noEmit` 无错、构建 `index-B8ElSyEV.js`；新增 3 条测试（三条续写分别出现、不再显示合并 sampleAnswer、拒绝 sampleAnswer 使用多个 connector、题面与提示词规则）。未做真实 API 出题验证。
- 2026-10-31 标题生成修复：**252/252**、`tsc --noEmit` 无错、构建 `index-IbkAd6l2.js`；新增 6 条测试（首行标题、Markdown 标题、长句/问句拒绝、标题优先级、标题提示词）。未做真实 API 出题验证。
- 2026-10-31 Q&A/Critical 答案修复：**256/256**、`tsc --noEmit` 无错、构建 `index-DZEKOTAF.js`；新增 4 条测试（完整答案提示词、占位符 q1 检测、空 critical 检测、完整答案通过、校验 warning）。未做真实 API 出题验证。
- 2026-10-31 Keywords model paragraph：**261/261**、`tsc --noEmit` 无错、构建 `index-Cnlmyvj7.js`；新增 5 条测试（关键词段落提示词、缺段检测、漏词检测、完整段落通过、页面显示 model paragraph）。未做真实 API 出题验证。
- 2026-10-31 Answer Key 板块过滤：**262/262**、`tsc --noEmit` 无错、构建 `index-CyGLruc2.js`；新增 1 条测试（未选板块不出现空 “ANSWERS” 标题）。未做真实 API 出题验证。
- 2026-11-02 UI 主题（`ui/overhaul`）：**278/278**、`tsc --noEmit` 无错、构建通过（`dist/assets/index-DYNw8tX3.js`）。新增 16 条测试（主题偏好/持久化/应用、试卷 4 种视图无主题串色、暗色规则全部限定在 `.swg-chrome`、导出样式表无 `[data-theme]`/`--swg`、导出 CSS 只含 TestPreview、index.html 不再引用 CDN、打印强制白底黑字）。Playwright（本机 Edge headless）1440×900 与 390×844：亮/暗两套截图、主题跨刷新保持、移动端抽屉开关、暗色打开 AI 配置弹窗；暗色下试卷 `background:#fff`/`color:#171c27`；暗色切 print 后 `body #fff`、`paper #fff`、文字黑、侧栏 `display:none`；**0 console/page error、0 外部请求**。
- 2026-11-02 生产上线 `427bad9d`（source `41d276f`）：合并后在 `main` 树复跑 **278/278**、`tsc --noEmit` 无错、构建产物与预览一致；线上核验 `comprequiz.chao.asia` JS=`assets/index-DYNw8tX3.js`、CDN 引用 0、1440/390 × 亮/暗 + 暗色打印全部通过、0 console error（唯一外部请求为 CF 自带 analytics beacon）。未做真实 API 出题验证。

## 8. 后续

- 工作台后续仅在独立目录开发，遵守其中 AGENTS.md 与 README.md；等用户指定地址后才部署。
- 工作台数据按浏览器来源隔离，原网址数据不会自动迁移，需备份导入导出。
- 出题可选优化：MC 选项长度、syntax 原文连续性警告，以及 Worker 部署脚本。
- **UI 待办**：等用户确认后再做 preview 部署（`npx wrangler pages deploy dist --project-name smart-worksheet-generator --branch ui/overhaul`，禁止 `--branch main`）；合并回 `main` 由 LOGIC-PDF 或用户执行。
- **UI handoff 给 LOGIC-PDF**：编辑视图的 `Print` 按钮直接 `window.print()`，而 `.editable-field` 带 `no-print`，所以从 editor 视图打印会缺题干/选项（需先切 print-std）。属打印/版式归属，未改。
- **UI 待办**：移动端 Level/Instructor 两列布局会把「B2 (Upper Intermediate)」截断（旧有问题，未在本次主题改动中处理）。

## 11. 操作日志（本地痕迹，每次追加一行）

| 时间 | 动作 | 结果 |
| --- | --- | --- |
| 2026-09-09 | B2 深度阅读改造：文章证据地图、Summary 五类覆盖、固定 MCQ 蓝图、B2 证据链硬校验与批次局部重生成；commit `aefadb6`；部署 CF Pages | ✅ 150/150；部署 `5192e2c3`，线上 `index-Bz4XWNgl.js` |
| 2026-09-09 | Codex：B2 Summary 稳定性修复（严格 5 空 5 答案、原文可定位、失败仅重生成 Summary ≤3 次、修提示词示例）；部署 CF Pages | ✅ 146/146；部署 `038871c0`，线上 `index-BMLCgdKj.js` |
| 2026-09-09 | 我已核验线上 `index-BMLCgdKj.js`、部署 `038871c0`、测试 146/146 | ✅ 与 Codex 报告一致 |
| 2026-09-09 | 提交 Codex 改动 + 同步本文件 → `ea9e4c8`，并 `git push origin main` | ✅ `dcbbb9c..ea9e4c8`，远程已同步 |
| 2026-09-09 | 新增 `AGENTS.md`（Codex 自动加载的协调规则，与 CLAUDE.md 同源，均指向本文件） | 本地 OK |
| 2026-09-06 | commit `835d5bd`（V4 修复 + summary 精修） | 本地 OK |
| 2026-09-06 | `git push origin main`(835d5bd) | ❌ 当时网络连不上 github.com:443 |
| 2026-09-06 | `wrangler pages deploy dist` | ✅ 部署 `b552e062`，线上 `index-Bwx-HLLi.js` |
| 2026-09-06 | commit `dcbbb9c`（移除 Electron）+ 部署 `bac7de3d` | ✅ 曾成功 push `96a8798..dcbbb9c` |
| 2026-09-07 | docs: `PROJECT_STATUS.md` / `CLAUDE.md` 增补 + 同步（`1a88755`,`1815b53`,`349625c`） | 本地 OK |

| 2026-09-10 | 读取 git status 与最近提交：HEAD 6319f10，仅 .claude/ 未跟踪；新增个人工作台计划与独立页面骨架 | 原出题页面保留，工作台开发中 |
| 2026-09-10 | git diff --stat / status 检查；工作台初版验证 | 161/161 测试、类型检查与生产构建通过；原出题源码未改，待部署 |
| 2026-09-10 | 使用现有 Wrangler 4.129.0 执行 CF Pages 部署；检查未发现 Claude 进程 | 9 个资源上传完成，等待发布结果 |
| 2026-09-10 | CF Pages 部署完成 484f6bf7 | 工作台与出题页双入口已发布，待提交和 push |
| 2026-09-10 | git add 指定工作台文件、计划、构建配置与状态文档 | 暂存成功；未包含 .claude/ 或缓存 |
| 2026-09-10 | git add 状态文档并 commit 0bfccaa | 工作台初版已提交；补充手机端设置入口与拖放默认行为保护 |
| 2026-09-10 | 补充手机端设置入口及拖放保护，再次运行 161 项测试和构建，执行 CF Pages 部署 | 验证通过，等待最终部署地址 |
| 2026-09-10 | 最终 CF 部署 e1b25309 完成 | 工作台 workbench-dwNbBPJc.js；原出题资源 worksheet-DLOi_EZb.js |
| 2026-09-10 | git add 指定修复文件并 commit 1463e4e；git push origin main | 成功 a473eb5..1463e4e；全部功能代码已同步 |
| 2026-09-10 | git add PROJECT_STATUS.md；文档 commit 1ff2164；push origin main | 成功 1463e4e..1ff2164；功能和发布文档已同步，本行保留为本地 push 审计记录 |
| 2026-09-10 | git status/log 检查：HEAD 1ff2164；用户要求拆分工作台并撤下错误上线 | 开始迁移到独立本地目录；不发布工作台，不分配域名 |
| 2026-09-10 | CF API 回滚到 5192e2c3 并核验；源码逐文件验证复制完整后移出出题项目 | comprequiz 恢复纯出题；独立工作台位于 D:/CLAUDEPROJECTS/personal-workbench；历史部署保留 |
| 2026-09-10 | 移除工作台源码并恢复出题单入口；验证两个独立项目 | 出题 150/150，工作台 11/11 与各自构建通过；精确缓存清除因 OAuth 权限不足失败 |
| 2026-09-10 | git diff/status 核对 | 仅本次拆分的 9 个文件变更，无其他源码改动 |
| 2026-09-10 | git add 指定迁出文件并 commit 117b3e3；启动 git push origin main | 修复已本地提交，push 等待网络响应 |
| 2026-09-10 | git push origin main 返回失败 | GitHub:443 连接失败；本地 117b3e3 已保存，线上已独立回滚，远程待网络恢复后同步 |
| 2026-09-10 | 用户指定工作台迁至 D:/ChatGPT/WorkingInterface | 已整体迁移并校验，旧独立目录已移走；阅读项目只更新去向记录，不改代码或部署 |
| 2026-09-18 | 修复 B2「无法生成」：证据地图/Summary/MC 从硬失败改为**优雅降级**（保留重试，失败时返回 best-effort 而非抛错）；B2 枚举字段 type/level/scope 改为大小写/空格不敏感比较 | ✅ 150/150；commit `b1b5d17` |
| 2026-09-18 | 重新 `npm run build`（确认单入口纯出题，无 workbench.html）并部署 CF Pages | ✅ 部署 `1cc38f01`，线上 `index-BiK__d3x.js`（cache-bypass 核验一致） |
| 2026-09-18 | `git push origin main` | ✅ `1ff2164..b1b5d17`，远程已同步 |
| 2026-09-18 | Summary **5 空保证**：新增 `ensureFiveBlanks` 机械补空（原文可查短语，去重、≤maxBlankWords）；commit `3621eef` | ✅ 152/152 |
| 2026-09-18 | 重新构建并部署 CF Pages | ✅ 部署 `219c266f`，线上 `index-ZPhA0dBV.js`（cache-bypass 核验一致） |
| 2026-09-18 | `git push origin main` | ✅ `b1b5d17..3621eef`，远程已同步 |
| 2026-09-18 | docs: 同步本文件（5 空保证 / 部署 `219c266f`）→ `2e62ff5`；`git push` 网络失败 | 本地 OK，远程待同步 |
| 2026-09-19 | **新增 TOEFL 式「Sentence Insertion」板块**（默认关闭、A2–C1、每份 2 题）：采用独立板块而非新 MC 题型；新增 `SentenceInsertionQuestion`、`keys.sentenceInsertion`、`GenerationOptions.sentenceInsertion`、`validators/sentenceInsertionValidator.ts`、TestPreview 渲染与 `.insertion-marker` 样式；commit `77f3d4d` | ✅ 178/178、`tsc --noEmit` 无错、构建通过 |
| 2026-09-19 | 重新构建并部署 CF Pages | ✅ 部署 `22f482c0` / `83740134`，线上 `index-CD_CY6n7.js`（cache-bypass 核验一致） |
| 2026-09-19 | `git push origin main`(`77f3d4d`) | ❌ GitHub:443 连接抖动，远程待同步 |
| 2026-10-19 | **MCQ 干扰项长度对齐**（词数差 ≤2，全级别）：新增共享词数助手、正确项相对校验、提示词规则 + 返回前自检；生成重试推广到所有级别，只重生成受影响的 5 题批次并按 id 合并；commit `3248c30` | ✅ 191/191、`tsc --noEmit` 无错、构建通过 |
| 2026-10-19 | 重新构建并部署 CF Pages | ✅ 部署 `301c9fba`，产物 `index-CsKcE3lM.js`（部署直连 URL 核验；自定义域本机网络不可达） |
| 2026-10-19 | `git push origin main` | ✅ `3621eef..3248c30`，远程已同步 |
| 2026-10-19 | **恢复 MCQ 生成速度**：A2/B1/C1 取消长度触发重试；B2 长度问题最多 1 轮；修复合并 id 大小写与选项前缀计数；commit `8fdd19d` | ✅ 195/195、`tsc --noEmit` 无错、构建通过 |
| 2026-10-19 | 重新构建并部署 CF Pages | ✅ 部署 `c5828dd8`，产物 `index-BTGkjgfy.js`（直连 URL 与 pages.dev 核验一致） |
| 2026-10-19 | `git push origin main` | ✅ 当时中断，2026-10-28 复核确认已同步（`abc7291..18f9fc9`） |
| 2026-10-28 | 接手核验：读状态文档、`git status/log`、`wrangler whoami`；CF 账号 `23104164…`、Pages 项目可写、无并发代理 | ✅ 环境就绪 |
| 2026-10-28 | 修正 `branch.main.merge`（`master`→`main`）并 `git push origin main` | ✅ `abc7291..18f9fc9`，远程 `main` 同步 |
| 2026-10-28 | `npm test`、`npx tsc --noEmit`、`npm run build` | ✅ 195/195、类型检查无错、产物 `index-BTGkjgfy.js`（可复现） |
| 2026-10-28 | `npx wrangler pages deploy dist --project-name smart-worksheet-generator --branch main` | ✅ 部署 `469c0e86`（Production/main，source `18f9fc9`）；直连与自定义域核验一致 |
| 2026-10-28 | docs: 同步部署记录 `ce9425d`；`git push origin main` | ✅ `18f9fc9..ce9425d`，远程 `main` 同步 |
| 2026-10-28 | docs: 收尾日志（本行所在提交）提交并 `git push origin main` | ✅ 远程 `main` 已同步 |
| 2026-10-28 | 线上浏览器冒烟（Playwright + 本机 Edge headless，访问 `comprequiz.chao.asia/?smoke`） | ✅ HTTP 200、标题 `Smart Worksheet Generator`、无 console/page 错误、首页 UI 正常渲染（A2–C1、Generate Sections 可见） |
| 2026-10-28 | 复现 B2 出题弹窗：模型返回大写 `Inference`/`Synthesis` 时，生成侧宽松检查通过、`validateMC` 严格比较判 error，重试永远不触发 | ✅ 新增回归测试 4 条（修复前 3 条失败，错误与线上截图一致） |
| 2026-10-28 | 修复：`type/cognitiveLevel/scope` 统一规范化；校验与生成共用 `B2_MC_SLOT_RULES`；残留元数据差异自动对齐为 warning；commit `4aa2792` | ✅ 199/199、`tsc --noEmit` 无错、构建 `index-BJ2aUbgQ.js` |
| 2026-10-28 | 重新构建并部署 CF Pages | ✅ 部署 `d55114c7`（Production/main，source `4aa2792`），产物 `index-BJ2aUbgQ.js`（直连源核验一致） |
| 2026-10-28 | 审查用户 B2 样卷：Q2 考百分比违反边界、Q7 多答案且正确答案最长、Q1/Q3/Q5/Q7 词数超差、多题可靠应试技巧排除 | ✅ 计划 `docs/superpowers/plans/2026-10-28-b2-quality-and-single-question-regeneration.md` |
| 2026-10-28 | B2 质量收紧：Q2 数字硬校验 + 干扰项/引文/Q8 提示词规则；commits `0e61c60`、`f9d42c2` | ✅ 测试通过 |
| 2026-10-28 | 单题重生：prompt/验收/重试 + 编辑器 ↻ + Undo；commits `e79f2ba`、`a89a0ef`、`38794a2`、`41e1b2e` | ✅ 212/212、tsc 无错 |
| 2026-10-28 | 修复单题重生副作用：校验可跳过答案分布轮换（`fixAnswerDistribution: false`），只改目标题；commit `13c8160` | ✅ 214/214、tsc 无错 |
| 2026-10-28 | 单题重生拒绝原样返回的题干；commit `8680523` | ✅ 215/215、tsc 无错 |
| 2026-10-28 | 修复 Sentence Insertion 歧义：[4] 与 [1] 同时成立；提示词禁止裸回指、[1] 结论句，校验加 warning；commit `dab808c` | ✅ 219/219、tsc 无错 |
| 2026-10-28 | 修复答案键重复：整卷生成随机散布正确项位置，提示词要求 A/B/C/D 分散、示例答案改 B；commit `6e892ae` | ✅ 222/222、tsc 无错 |
| 2026-10-28 | 重新构建并部署 CF Pages | ✅ 部署 `02dd5bc4`（Production/main，source `6e892ae`），产物 `index-aa2fPlIX.js` |
| 2026-10-29 | 建立双流分工：新增 `SKILL.md`（文件归属/锁/部署权限/完成定义），`AGENTS.md`、`CLAUDE.md` 改为强制先读 | ✅ 文档完成 |
| 2026-10-29 | 当前对话归属 **LOGIC-PDF**；UI 对话使用独立 worktree `../smart-worksheet-generator-ui` + preview 部署 | 约定生效，锁表已建 |
| 2026-10-29 | 创建 UI worktree `D:/CLAUDEPROJECTS/阅读出题/smart-worksheet-generator-ui`（`ui/overhaul`）并 `npm install` | ✅ 160 包安装完成，可直接开新对话 |
| 2026-10-29 | UI 流开工：读 `SKILL.md`/`AGENTS.md`/本节 §0，占 UI 锁（worktree `ui/overhaul`）；只读勘察 `App.tsx`、`index.html`、`index.css`、壳层组件与线上站 | 发现线上壳层依赖 `cdn.tailwindcss.com` 与 cdnjs Font Awesome；本机网络两者均不可达，1440/390 截图显示整站无样式（textarea 宽 168px、图标撑成巨图）。未改产品代码，未重建 `dist/`、未部署 |
| 2026-10-31 | 修复 Sentence Expansion：fact 改为单一分句，禁止预置连接词与结果/转折/原因/条件从句；生成侧命中即重写一次，校验侧 warning；commit `11a0c30` | ✅ 229/229、tsc 无错 |
| 2026-10-31 | 重新构建并部署 CF Pages | ✅ 部署 `b0e205cd`（Production/main，source `11a0c30`），产物 `index-zsXRsRz_.js` |
| 2026-10-31 | Sentence Expansion 难度分层：新增 `expansionRules.ts`，A2/B1/B2/C1 独立词数带与连接词池，提示词+校验+重试共用；commit `f7919a6` | ✅ 238/238、tsc 无错 |
| 2026-10-31 | 重新构建并部署 CF Pages | ✅ 部署 `b7e78d3a`（Production/main，source `f7919a6`），产物 `index-Db6h2QOZ.js` |
| 2026-10-31 | 重构 Sentence Expansion 分级：去掉连接词白名单，改为软词数带 + 逻辑功能菜单 + 每题 `continuations` 续写证明；commit `e0375a7` | ✅ 237/237、tsc 无错 |
| 2026-10-31 | 重新构建并部署 CF Pages | ✅ 部署 `c475e18a`（Production/main，source `e0375a7`），产物 `index-DpciWQ_U.js` |
| 2026-10-31 | 修复文章库：Save Article 按内容新建/更新，生成新建 worksheet 项目且不覆盖 article；commit `29bc926` | ✅ 243/243、tsc 无错；Playwright 连存 3 篇=3 条 |
| 2026-10-31 | 重新构建并部署 CF Pages | ✅ 部署 `a9e7df13`（Production/main，source `29bc926`），产物 `index-CtTZgqBo.js` |
| 2026-10-31 | 修复 Expansion model answer 揉合三个连接词：按 connector 分开渲染三条答案，题面改为 Choose ONE；提示词/校验禁止 sampleAnswer 使用多个 offered connector；commit `fa17395` | ✅ 246/246、tsc 无错 |
| 2026-10-31 | 重新构建并部署 CF Pages | ✅ 部署 `d789ecad`（Production/main，source `fa17395`），产物 `index-B8ElSyEV.js` |
| 2026-10-31 | 修复标题：首行标题直接使用，否则短请求生成；不再依赖 Summary 板块；commit `59ba5bc` | ✅ 252/252、tsc 无错 |
| 2026-10-31 | 重新构建并部署 CF Pages | ✅ 部署 `b4306bdd`（Production/main，source `59ba5bc`），产物 `index-IbkAd6l2.js` |
| 2026-10-31 | 修复 Q&A/Critical 无答案：提示词要求完整模型答案，生成侧检测 q1 占位符/空 critical 并重写，校验加 warning；commit `a51eebe` | ✅ 256/256、tsc 无错 |
| 2026-10-31 | 重新构建并部署 CF Pages | ✅ 部署 `2077650d`（Production/main，source `a51eebe`），产物 `index-DZEKOTAF.js` |
| 2026-10-31 | 补 Keywords 参考答案：`keys.keywords` model paragraph，提示词/重试/校验/页面展示；commit `1039216` | ✅ 261/261、tsc 无错 |
| 2026-10-31 | 重新构建并部署 CF Pages | ✅ 部署 `12cbfe3a`（Production/main，source `1039216`），产物 `index-Cnlmyvj7.js` |
| 2026-10-31 | 修复 Answer Key 空白标签：按 visibleSections 过滤 + 无内容不渲染标题；commit `6f47101` | ✅ 262/262、tsc 无错 |
| 2026-10-31 | 重新构建并部署 CF Pages | ✅ 部署 `022d2fb2`（Production/main，source `6f47101`），产物 `index-CyGLruc2.js` |
| 2026-10-31 | GitHub 不可达，创建本地 + OneDrive 备份：完整 bundle、main/UI 源码 zip、dist、UI 补丁、RESTORE.md；实际 clone 恢复测试通过 | ✅ bundle 可恢复 `2101aec`，校验和一致 |
| 2026-11-02 | UI 流把 `ui/overhaul` 重基线到 `main`（落后 20 个提交，含 App.tsx 逻辑改动） | ✅ `git checkout -B ui/overhaul main`（分支原无独有提交），工作树干净 |
| 2026-11-02 | 新增 light/dark 主题：`theme.ts` + `components/ThemeToggle.tsx`、`<html data-theme>` + `public/theme-bootstrap.js` 首帧生效、localStorage `swg_theme` 记忆、跟随系统偏好 | ✅ 主题跨刷新保持；1440/390 双主题截图正常 |
| 2026-11-02 | 样式改为构建产物：新增 `app.css`（设计令牌 + `.swg-chrome` 暗色作用域）与 `tailwind.config.js`，`npm run build:appcss` 生成 `public/app-tailwind.css`；`index.html` 去除 `cdn.tailwindcss.com` 与 cdnjs Font Awesome，图标改内联 SVG（`components/Icon.tsx`） | ✅ 0 外部请求，CDN 不可达时不再整站无样式 |
| 2026-11-02 | PDF/打印防反色：暗色规则全部限定 `.swg-chrome`，`.swg-paper-frame` 强制 `color-scheme: light`，`@media print` 强制白底黑字；新增 `components/__tests__/themeIsolation.test.tsx`（10 条）守住试卷/导出不受主题影响 | ✅ 暗色下试卷 `#fff`/深色字；暗色切 print 后全白黑字；导出 CSS 无主题规则 |
| 2026-11-02 | 顺带修移动端：侧栏改为可关抽屉（遮罩 + 关闭按钮），去掉 `document.querySelector('.lg\\:block')` 的类名 hack；新增 `public/favicon.svg` 消除 favicon 404 | ✅ 抽屉开关正常，console 0 error |
| 2026-11-02 | `ui: add light/dark workspace theme on self-hosted Tailwind` 提交（`f30935c`，分支 `ui/overhaul`，未推送、未部署） | ✅ 16 个文件，未含 `dist/`、`.claude/`、`node_modules/` |
| 2026-11-02 | `npm run build`（产物 `assets/index-DYNw8tX3.js`）后 preview 部署：`npx wrangler pages deploy dist --project-name smart-worksheet-generator --branch ui/overhaul` | ✅ 部署 `1dabba31`；`https://1dabba31.smart-worksheet-generator.pages.dev`、别名 `https://ui-overhaul.smart-worksheet-generator.pages.dev` |
| 2026-11-02 | 线上预览核验（本机 Edge headless）：两个 URL 200、产物名一致、1440/390 × 亮/暗 + 抽屉 + 暗色打印、主题持久化 | ✅ 0 console/page error、0 外部请求；暗色试卷与打印均白纸黑字 |
| 2026-11-02 | 构建产生的 `public/export-tailwind.css` 顺序噪声已 `git checkout` 回退 | ✅ 工作树干净，未混入 UI 提交 |
| 2026-11-02 | `git push -u origin ui/overhaul` | ❌ GitHub 连接被重置（`Connection was reset`），远程待同步；本地 3 个提交（`f30935c`、`6aeda95`、docs）已保存 |
| 2026-11-02 | **用户口径变更**：改完经用户确认说“发了／发／上生产”= 直接上生产。已写入 `SKILL.md` §4/§7、`AGENTS.md` §4、本文件 §3 | ✅ 规则生效；本次按此执行 |
| 2026-11-02 | 用户确认上线 → `git merge --ff-only ui/overhaul`（main `234ea88`→`41d276f`），在 main 树跑 `npm test`/`tsc --noEmit`/`npm run build` | ✅ 278/278、tsc 无错、产物 `assets/index-DYNw8tX3.js` |
| 2026-11-02 | 生产部署第 1 次 `--branch main` | ❌ `fetch failed`（到 CF API 的连接被重置），未上线；随后探测 API 可达 |
| 2026-11-02 | 生产部署重试 `npx wrangler pages deploy dist --project-name smart-worksheet-generator --branch main` | ✅ 部署 `427bad9d`；`https://427bad9d.smart-worksheet-generator.pages.dev` |
| 2026-11-02 | 生产核验：`comprequiz.chao.asia`（no-cache + 随机参数）JS=`assets/index-DYNw8tX3.js`、含 `app-tailwind.css`/`theme-bootstrap.js`、CDN 引用 0 个；Playwright 1440/390 × 亮/暗 + 暗色打印 | ✅ 0 console/page error；暗色试卷与打印均白纸黑字；唯一外部请求是 CF 自带 analytics beacon |
| 2026-11-02 | 生产上线为用户指令越界（用户确认上线），记录于本条 | 说明：按用户新口径执行，生产部署不再等待 LOGIC-PDF |
| 2026-11-02 | `docs: ship the theme to production and record the user's go-live rule` 提交（`d395761`：`SKILL.md`、`AGENTS.md`、本文件）并 `git push origin main` | ✅ `71b6f45..d395761`，远程 `main` 已同步；`ui/overhaul` 已快进到同点 |
| 2026-12-24 | 复核 `npm test`、线上版本与 CDN 引用 | ✅ 278/278；`comprequiz.chao.asia` HTTP 200、JS `assets/index-DYNw8tX3.js`、CDN 引用 0 |
| 2026-12-24 | 交付 2026.12 近况页 + 创新奖申报梳理；修正 `PRESENTATION.html` 过期口径 | ✅ 文档完成；未改产品代码、未部署 |
| 2026-12-24 | `docs: add Dec 2026 worksheet status page and award workflow draft` 提交（`19a3127`）并 `git push origin main` | ✅ `d395761..19a3127`，远程 `main` 已同步 |
| 2026-12-24 | 修正近况页页脚数据口径（SWG 本地存储、VocabQuiz 数据来自生产库）并本地提交；`git push` | ⚠️ 本地已提交；GitHub:443 不可达，远程待推送 |
| 2026-12-24 | 按用户口径收敛为 SWG 单项目：重写创新奖申报稿（参考模联创新奖稿的结构与简洁度）、近况页移除其他项目、删除三项目混合稿 | ✅ 新稿 4 页；近况页 1440/390 无破图、无 console error；未改产品代码、未部署 |
| 2026-12-24 | `docs: focus the worksheet award application on SWG only` 提交（`dcf132f`）并 `git push origin main` | ✅ `f67b7f8..dcf132f`，远程 `main` 已同步 |
| 2026-12-31 | main 空提交 8db3abb | A1–C1 优化前回滚点，用户指定补 A1 选择入口 |
| 2026-12-31 | A1 入口、分级提示词、并行容错、完整短语 | 模拟测试通过，开始构建 |
| 2026-12-31 | 暂存 11 个代码和测试文件，提交 dadeb78 | 检查通过，排除 .memsearch |
| 2026-12-31 | push origin main | 38b3aaa..dadeb78 成功，含回滚点；交接记录单独提交 |
| 2026-12-31 | 交接提交 6a360ec 已推送 | 用户确认生产发布 |
| 2026-12-31 | npx 安装依赖等待过长，上传前停止 | 改用本机 Wrangler 4.172.1 |
| 2026-12-31 | main 6a360ec 构建、285/285、部署 be082632 | https://comprequiz.chao.asia/ HTTP 200 index-FBlSZZM5.js，Edge A1 通过，旧版 427bad9d |
| 2026-12-31 | c4889c8 已推送 | 开始 Q10，保留为回滚点 |
| 2026-12-31 | Q10 六选三及摘要回填修正 | 本地验证中 |
| 2026-12-31 | 指定文件暂存、检查并提交 4c841a2 | Q10 与 Summary，287/287 |
| 2026-12-31 | CF main 74a1592a | https://comprequiz.chao.asia/ 200 index-CY4mIOi9.js，Edge 无页面错误 |
| 2026-12-31 | push origin main | c4889c8..4c841a2 成功 |
| 2026-12-31 | 22d8b4d 已同步 | 修复实测 Q10 缺失和旧校验 |
| 2026-12-31 | 暂存提交 e7aa363、push main 成功 | Q10 修复及旧规则清理 |
| 2026-12-31 | CF main 1f3ec82d | https://comprequiz.chao.asia/ HTTP 200 index-DTo8uATC.js |
| 2026-12-31 | 7f2a560 已推送，创建空提交 9cd3923 | 全等级命题优化回滚基线 |
| 2026-12-31 | 指定暂存、检查、提交 a45bd9d，push main 成功 | 含基线 9cd3923，297/297 |
| 2026-12-31 | CF main da8bfb59 | https://comprequiz.chao.asia/ HTTP 200 index-Bc-D1-sO.js |
| 2026-12-31 | cb776c3 已推送，建立 8c20762 | 摘要与证据题回滚基线 |
| 2027-01-01 | LOGIC-PDF 选空与证据推断，指定暂存提交 | 299 测试、tsc、build 通过，Colombia 摘要回放通过 |
| 2027-01-01 | 99e32d6 提交、CF main 63be7a51、push 成功 | 正式域名 Edge 200 新 JS 无控制台错误。未实测 DSF 多卷或重测导出。 |
| 2027-01-01 | 释放锁，提交同步状态并推送 main | 基线 8c20762 |
| 2027-01-01 | main 3e472e9 已同步；空提交 b8b6fee | A1–C1 取材优化基线 |
| 2027-01-01 | 指定暂存及提交取材优化 | 301 测试、tsc、build、Edge 原卷 HTML 导出及 A4 打印冒烟。未跑真实 DSF |
| 2027-01-01 | f7da139，CF main 187c90ff，push 成功 | Edge 正式域名 200，index-B5Umwir0.js 无控制台错误 |
| 2027-01-01 | 释放锁，提交同步状态并推送 main | 回滚点 b8b6fee |
| 2027-01-01 | main 2eb46bb 已同步，空提交 665f7a7 | 精炼摘要与答案唯一性基线 |
| 2027-01-01 | 指定暂存、检查、提交摘要精炼与证据题 | 301 测试、tsc、build、Edge 原卷 HTML 导出及 A4 打印通过，未实测 DSF |
| 2027-01-01 | 61f3f6f，CF main 0a68c751，push 成功 | Edge 正式域名 200，新 JS 无控制台错误 |
| 2027-01-01 | 释放锁，提交同步状态并推送 main | 回滚点 665f7a7 |
| 2027-01-01 | 2ce9c4f 已同步，空提交 82570d8 | 短答案与单一主张基线 |
| 2027-01-01 | 指定暂存、检查、提交短答案与证据题 | 303 测试、tsc、build、Instagram 摘要回放、Edge HTML 导出及 A4 打印通过，未实测 DSF |
| 2027-01-01 | e7a6c2e，CF 1184e4da | 正式域名 Edge 复查 200 新 JS 无控制台错误，GitHub 443 重试超时 |
| 2027-01-01 | 释放锁，提交状态，再次 push main | 本地基线 82570d8 |
| 2027-01-01 | main 空提交 7ef0645 | Q1–9 独立性优化基线 |
| 2027-01-01 | 基线 push 443 超时；指定暂存、检查、提交 MCQ | 303 测试、tsc、build、Instagram Edge HTML 导出及 A4 打印通过，未实测 DSF |
| 2027-01-01 | 04cb6a0，CF 8473ec4a | Edge 正式域名 200 新 JS 无控制台错误 |
| 2027-01-01 | 释放锁，提交状态并重试 push main | 本地回滚 7ef0645 |
| 2027-01-01 | b821a01 push 成功，补记同步结果并提交推送 | 2ce9c4f..b821a01 已同步 |
| 2027-01-01 | 8d93270 已同步，提交 ed8b52b | 可选词汇题基线 |
| 2027-01-01 | 指定暂存、检查、提交可选词汇题 | 304 测试、tsc、build、Edge 样卷 HTML 导出及 A4 打印通过，未实测 DSF |
| 2027-01-01 | ff75a3b，CF e8f3e1e2，push 成功 | 正式域名 Edge 200 新 JS 无控制台错误 |
| 2027-01-01 | 释放锁，提交状态并推送 main | 回滚 ed8b52b |
| 2027-01-01 | bfdd031 已同步，提交 258d90b | 课堂题型样例基线 |
| 2027-01-01 | 指定暂存、检查、提交课堂样例与评分表 | 305 测试、tsc、build、Edge Usership HTML 导出及 A4 打印，未实测 DSF |
| 2027-01-01 | 0ecdaad CF 7d81189f 正式域名 Edge 200 新 JS 无报错 | GitHub 重试超时 |
| 2027-01-01 | 释放锁，提交状态并重试推送 | 交接检查 origin/main |
| 2027-01-01 | GitHub 恢复，bfdd031..b8ef0df push 成功 | 核对 main 同步，提交并推送交接记录 |
| 2027-01-02 | d1369ae 已同步，空提交 c6ee008 | 代码回归工具基线 |
| 2027-01-02 | 离线三套历史卷、两篇说明文，模拟三路调用，306 测试、tsc、build 通过 | 指定暂存提交工具与选句调整，未真实调用或部署 |
| 2027-01-02 | push 5cbf3b5 成功，释放锁，提交同步记录并推送 | 基线 c6ee008 |
| 2027-01-02 | 58aede9 已推送，真实 DSF 首轮三套 | 复核推断题与考点泄露 |
| 2027-01-02 | 迭代推断、长证据和事实题，指定暂存提交 | 306 测试、tsc、build 通过，按用户要求纯代码评估 |
| 2027-01-02 | e16d009 CF 363db9e6 HTTP 200 新 JS | push 连接重置，释放锁，提交状态并重试 |
| 2027-01-02 | 建立 b2aa7d5 | 同文五卷复测前基线 |
| 2027-01-02 | 指定暂存、检查、提交同文迭代 | 313 测试、tsc、build；三版共15套真实 DSF，未操作浏览器 |
| 2027-01-02 | 4680d31 CF 8419afdb 生产 HTTP 200 脚本匹配 | 释放锁，git 状态检查、推送暂未确认，提交状态并重试 |
| 2027-01-02 | git status / commit / rev-parse f982300 | 写作基线，上轮 push 超时 |
| 2027-01-02 | 写作指定暂存、检查与提交 | DSF 同文七轮，最终 .worksheet-eval/1798877172624，315 测试、tsc、构建通过 |
| 2027-01-02 | CF d8ba44c0 首页及脚本 200，git push e6c7bfc 成功 | 释放锁，提交同步状态并推送、核对分支 |

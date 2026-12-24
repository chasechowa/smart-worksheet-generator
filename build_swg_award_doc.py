# -*- coding: utf-8 -*-
"""Build the SWG-only 2026 Innovation Award application, following the reference layout."""
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = r"D:\CLAUDEPROJECTS\阅读出题\copy-of-smart-worksheet-generator\SmartWorksheetGenerator_创新奖申报_2026-12-24.docx"
LATIN = "Times New Roman"
EAST = "宋体"

doc = Document()

# ---- page setup: same margins as the reference ----
for section in doc.sections:
    section.page_width = Cm(21.0)
    section.page_height = Cm(29.7)
    section.left_margin = Cm(2.4)
    section.right_margin = Cm(2.4)
    section.top_margin = Cm(2.0)
    section.bottom_margin = Cm(2.0)

# ---- Normal: 12pt, 2-character first-line indent, 19pt line spacing, 3pt after ----
style = doc.styles["Normal"]
style.font.name = LATIN
style.font.size = Pt(12)
style.element.rPr.rFonts.set(qn("w:eastAsia"), EAST)
style.paragraph_format.line_spacing = Pt(19)
style.paragraph_format.space_after = Pt(3)
style.paragraph_format.first_line_indent = Cm(0.85)

for name, size, color in [("Heading 1", 14, "365F91"), ("Heading 2", 12, "4F81BD")]:
    st = doc.styles[name]
    st.font.name = LATIN
    st.font.size = Pt(size)
    st.font.bold = True
    st.font.color.rgb = RGBColor.from_string(color)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), EAST)
    st.paragraph_format.space_before = Pt(7 if name == "Heading 1" else 3)
    st.paragraph_format.space_after = Pt(3)
    st.paragraph_format.line_spacing = Pt(23)


def set_run(run, size=12, bold=None, color=None, italic=None):
    run.font.name = LATIN
    run.font.size = Pt(size)
    if bold is not None:
        run.bold = bold
    if italic is not None:
        run.italic = italic
    if color:
        run.font.color.rgb = RGBColor.from_string(color)
    rPr = run._element.get_or_add_rPr()
    rFonts = rPr.find(qn("w:rFonts"))
    if rFonts is None:
        rFonts = OxmlElement("w:rFonts")
        rPr.append(rFonts)
    rFonts.set(qn("w:ascii"), LATIN)
    rFonts.set(qn("w:hAnsi"), LATIN)
    rFonts.set(qn("w:eastAsia"), EAST)
    return run


def title_line(text, size, bold=False, after=3, line=29):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Cm(0)
    p.paragraph_format.space_after = Pt(after)
    p.paragraph_format.line_spacing = Pt(line)
    set_run(p.add_run(text), size=size, bold=bold)
    return p


def h(text, level=1):
    p = doc.add_heading(level=level)
    set_run(p.add_run(text), size={1: 14, 2: 12}[level], bold=True, color={1: "365F91", 2: "4F81BD"}[level])
    return p


def body(text, first_indent=True):
    p = doc.add_paragraph()
    if not first_indent:
        p.paragraph_format.first_line_indent = Cm(0)
    set_run(p.add_run(text))
    return p


def small(text, bold=False):
    p = doc.add_paragraph()
    p.paragraph_format.first_line_indent = Cm(0)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.line_spacing = Pt(17)
    set_run(p.add_run(text), size=10.5, bold=bold)
    return p


def shade(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill)
    tcPr.append(shd)


def set_cell(cell, text, bold=False):
    cell.text = ""
    p = cell.paragraphs[0]
    p.paragraph_format.first_line_indent = Cm(0)
    p.paragraph_format.space_after = Pt(1)
    p.paragraph_format.line_spacing = Pt(16)
    set_run(p.add_run(text), size=10.5, bold=bold)


def table(headers, rows, widths):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    for i, text in enumerate(headers):
        shade(t.rows[0].cells[i], "DFEBF7")
        set_cell(t.rows[0].cells[i], text, bold=True)
    for row in rows:
        cells = t.add_row().cells
        for i, text in enumerate(row):
            set_cell(cells[i], text)
    for row in t.rows:
        for i, w in enumerate(widths):
            row.cells[i].width = Cm(w)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)
    return t


# ================= 正文 =================
title_line("2026 年度创新奖申报", 18, bold=True)
title_line("Smart Worksheet Generator：AI 英语阅读出题工作流", 10.5)
title_line("申报人：【姓名】　　学部：【　　】", 10.5)

h("一、项目概况", 1)
body("英语阅读教学需要大量分层练习。每出一套卷，教师都要读文章、定题型、写题干与选项、配答案、排版、做答案页，还要逐题核对答案是否与原文一致、选项是否均衡；一套高质量练习卷往往需要数小时。2026 年 6 月，我针对这一日常工作中的重复劳动，开始开发 Smart Worksheet Generator：教师粘贴一篇文章，选择 A2–C1 难度与需要生成的板块，工具用 AI 生成摘要填空、阅读理解选择、句子插入、语法拆解、句子扩展、关键词段落、问答与批判性思维等 8 类内容及完整答案键；教师可直接编辑、逐题重生，再导出打印版、PDF 或可交互答题的 HTML。项目上线后持续迭代，现运行于 comprequiz.chao.asia（2026 年 12 月版本 427bad9d，278 项自动化测试全部通过）。（附一）")
body("项目不是简单地把文章交给 AI 写题。AI 生成快，但答案可能错、选项可能失衡、难度可能偏离；老师真正需要的是一份“敢直接印”的卷子。因此工具从第一版起就把三件事放在一起：AI 生成、规则校验、教师审校。教师保留最终决定权，工具负责把初稿做出来、把可验证的错误挑出来，并把重复的排版和答案页做完。")

h("二、项目实施与功能创新", 1)
h("（一）把出题流程收进一个入口", 2)
body("教师把文章粘贴进页面，选择难度与板块，一次生成所需内容；同一篇文章可以保存、反复出题，标题自动生成。生成结果按 Summary、逻辑选择、句子插入、语法拆解与写作工坊等板块组织，答案键随卷生成；写作工坊包含句子扩展、关键词段落、Q&A 与批判性思维四个子模块。教师可以只生成需要的部分，不必整卷重来。（附二）")
h("（二）把“生成结果”做成“能用的卷子”", 2)
body("这是项目与普通 AI 对话工具的主要区别。工具按板块做确定性校验：摘要保证恰好 5 空，阅读理解按 A2–C1 蓝图固定十题；B2 使用共享文章证据地图，限制数字题、绝对化干扰项与不等长引文；每个干扰项与正确答案的词数差不超过 2；正确项位置随机分布并保持 A/B/C/D 平衡；句子插入禁止“Such/This/It”等裸回指放在 [1]、结论句放在 [4] 等歧义写法。答案键也做完整性校验：关键词段落、Q&A 参考答案、批判性思维答案缺项或过短会触发重写。生成失败时返回可用的最佳结果，而不是整份丢弃。教师可在编辑视图对任意一题 ↻ 重生（最多 3 次质量重试、一步撤销），也可以直接修改文字。（附三）")
h("（三）持续迭代，把工具做稳", 2)
body("从 2026 年 6 月首版到 2026 年 11 月，项目完成 104 次提交，形成 27 个测试文件、278 项自动化测试；2026 年 11 月加入亮/暗主题与自托管样式，去掉外部 CDN 依赖，补上移动端抽屉，试卷、打印与导出保持白纸黑字。工具支持 DeepSeek、Kimi 与自定义 OpenAI 兼容接口，API Key 与项目保存在本机；打印、PDF 与自包含 HTML 三种输出均在浏览器内完成。每轮迭代先补测试、再上线，并把验证结果记录在项目状态文档中。")

h("三、实际改变与项目影响力", 1)
h("（一）已产生的直接效果", 2)
body("从使用流程看，一套卷的准备工作从“逐题编写、排版、做答案”变为“一次生成、审校、导出”；单题重生让老师只改有问题的题，不必整卷返工，重复劳动集中在审校环节。工具已在日常备课中实际使用。【请补：实际使用教师数、出卷数、使用班级、平均用时对比，例如“以前一套卷约　小时，现在约　分钟”】")
h("（二）经过初步验证的效果", 2)
body("工具本身已通过 278 项自动化测试；2026 年 11 月在 1440 与 390 两种宽度、亮/暗两套主题下完成浏览器核验，0 console/page error；2026 年 12 月复核线上版本 427bad9d 正常访问、外部 CDN 引用为 0。【请补：1–2 位教师的使用反馈与课堂试用感受；如已有学生前后测或课堂练习数据，请补在这段】")
h("（三）可预期的潜在影响", 2)
body("同一篇文章可按不同难度生成多套卷，同一篇文章也可反复生成不同题目，便于分层教学与课堂再练；教师省下的时间可以用于面批、讲评和个别辅导。工具按板块生成、按难度设规则的做法，也可以迁移到其他学科的阅读材料出题。")
h("（四）对学校及他人的推广与启发价值", 2)
body("工具以纯 Web 方式运行，无需安装，英语组教师打开网址即可使用；API Key 存在本机，项目和文章存在浏览器，不依赖学校采购服务器。项目状态页、功能说明与测试记录可随工具一起共享，便于其他教师照着自己的材料使用或二次开发。它提供的启发是：AI 进课堂不一定是“多一个聊天窗口”，也可以是把教师日常的重复劳动接过去，让教师把时间放回教学判断。")

h("结语", 1)
body("我希望 Smart Worksheet Generator 成为英语教师备课时一个可靠的小工具：把读文章、出题、排版、做答案这些重复劳动压缩到一次审校里，让老师有更多时间看学生、讲问题、做判断。项目仍在迭代，我会继续把题目质量和课堂反馈放在第一位。")

# ================= 附件 =================
doc.add_page_break()
h("附件　项目历程与成果材料", 1)
small("以下材料可随正文一并提交；每条请注明日期与提供人。正文按“附一”至“附四”引用；【】内为待补充内容。", bold=False)

h("附一　项目沿革", 2)
small("项目从 2026 年 6 月首版持续迭代到 2026 年 12 月；关键节点如下。", bold=False)
table(
    ["时间", "版本/节点", "主要内容"],
    [
        ["2026.06", "V1 核心出卷", "Summary、逻辑选择、语法拆解、写作工坊与答案键；打印、PDF、HTML 三类输出；A2–C1 四档难度"],
        ["2026.09", "V2 结构校验", "Sentence Insertion 上线（可选 2 题）；Summary 恰好 5 空保证；生成失败返回最佳结果"],
        ["2026.10", "V3 质量与可控", "单题重生与一步撤销；B2 质量边界；答案随机分布；干扰词数差 ≤2；答案键补全"],
        ["2026.11", "V4 可交付体验", "亮/暗主题；自托管 Tailwind（去 CDN）；移动端抽屉；试卷/打印固定白纸黑字"],
        ["2026.12", "当前版本", "线上 427bad9d；278 项自动化测试全部通过；0 外部 CDN 依赖"],
    ],
    [2.2, 3.2, 11.0],
)
small("【请补：首次在课堂上使用的日期、使用教师与班级；如保留早期版本截图、测试记录或发布记录，请附在这里。】", bold=False)

h("附二　功能与操作流程", 2)
small("8 类生成内容：Summary Completion、Logical Analysis、Sentence Insertion、Syntax Deconstruction、Sentence Expansion、Keyword Paragraph、Q&A Chain、Critical Thinking；Answer Key 随卷生成。", bold=False)
small("操作流程：粘贴文章 → 选择 A2–C1 难度与板块 → 生成 → 审校/单题重生 → 导出打印、PDF 或交互 HTML。", bold=False)
small("【插入输入页、编辑页、打印/交互视图截图或 30 秒录屏；注明截图日期。】", bold=False)

h("附三　质量验证", 2)
small("自动化测试：278 项，27 个测试文件全部通过（2026-12-24 复核）。", bold=False)
small("线上核验：comprequiz.chao.asia HTTP 200；JS assets/index-DYNw8tX3.js；CDN 引用 0（2026-12-24）。", bold=False)
small("主题与导出：10 条主题隔离测试；1440/390 两种宽度、亮/暗两套主题、暗色打印均通过，0 console/page error（2026-11-02）。", bold=False)
small("【附：测试输出截图、线上访问截图、主题/打印对比截图。】", bold=False)

h("附四　使用与反馈记录", 2)
small("【请补：教师计时对比表——以前手工出一套阅读卷与现在用工具出卷所需时间；使用班级与学生数；学生课堂练习/前后测数据。】", bold=False)
small("【请补：1–2 位教师的使用反馈或原话；如允许，附学生练习照片、课堂使用照片（注意授权）。】", bold=False)
small("【请补：英语组内试用/培训记录；其他学科迁移尝试；分享链接或操作说明文档。】", bold=False)

doc.save(OUT)
print("saved", OUT)

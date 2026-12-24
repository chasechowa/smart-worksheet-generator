# -*- coding: utf-8 -*-
"""Build the 2026 Innovation Award planning docx for the AI English teaching workflow."""
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = r"D:\CLAUDEPROJECTS\阅读出题\copy-of-smart-worksheet-generator\AI英语教学工作流_创新奖申报梳理_2026-12-24.docx"
FONT = "Microsoft YaHei"
BODY = 10.5

doc = Document()

# Page setup
for section in doc.sections:
    section.page_width = Cm(21.0)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(2.1)
    section.bottom_margin = Cm(2.0)
    section.left_margin = Cm(2.2)
    section.right_margin = Cm(2.2)

# Normal style
style = doc.styles["Normal"]
style.font.name = FONT
style.font.size = Pt(BODY)
style.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
style.paragraph_format.line_spacing = 1.34
style.paragraph_format.space_after = Pt(4)

# Heading styles
for name, size, color in [("Heading 1", 15, "1D4ED8"), ("Heading 2", 12, "111827"), ("Heading 3", 11, "1F2937")]:
    st = doc.styles[name]
    st.font.name = FONT
    st.font.size = Pt(size)
    st.font.bold = True
    st.font.color.rgb = RGBColor.from_string(color)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
    st.paragraph_format.space_before = Pt(12 if name == "Heading 1" else 9)
    st.paragraph_format.space_after = Pt(4)
    st.paragraph_format.line_spacing = 1.2


def set_run(run, size=BODY, bold=None, color=None, italic=None):
    run.font.name = FONT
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
    rFonts.set(qn("w:ascii"), FONT)
    rFonts.set(qn("w:hAnsi"), FONT)
    rFonts.set(qn("w:eastAsia"), FONT)
    return run


def para(text="", size=BODY, bold=None, color=None, italic=None, align=None, space_after=4, indent=None):
    p = doc.add_paragraph()
    if align:
        p.alignment = align
    p.paragraph_format.space_after = Pt(space_after)
    if indent is not None:
        p.paragraph_format.left_indent = Cm(indent)
    if text:
        set_run(p.add_run(text), size=size, bold=bold, color=color, italic=italic)
    return p


def rich(parts, size=BODY, align=None, space_after=4):
    """parts = [(text, {"bold":True,"color":"..."}), ...]"""
    p = doc.add_paragraph()
    if align:
        p.alignment = align
    p.paragraph_format.space_after = Pt(space_after)
    for text, fmt in parts:
        set_run(p.add_run(text), size=size, bold=fmt.get("bold"), color=fmt.get("color"), italic=fmt.get("italic"))
    return p


def h(text, level=1):
    p = doc.add_heading(level=level)
    set_run(p.add_run(text), size={1: 15, 2: 12, 3: 11}[level], bold=True, color={1: "1D4ED8", 2: "111827", 3: "1F2937"}[level])
    return p


def bullet(text, level=0):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.left_indent = Cm(0.55 + 0.55 * level)
    p.paragraph_format.space_after = Pt(2)
    set_run(p.add_run(text))
    return p


def num(text):
    p = doc.add_paragraph(style="List Number")
    p.paragraph_format.space_after = Pt(2)
    set_run(p.add_run(text))
    return p


def shade(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill)
    tcPr.append(shd)


def set_cell(cell, text, bold=False, size=9, color=None, align=None):
    cell.text = ""
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(1)
    p.paragraph_format.line_spacing = 1.18
    if align:
        p.alignment = align
    set_run(p.add_run(text), size=size, bold=bold, color=color)


def set_repeat_header(row):
    trPr = row._tr.get_or_add_trPr()
    tblHeader = OxmlElement("w:tblHeader")
    tblHeader.set(qn("w:val"), "true")
    trPr.append(tblHeader)


def set_cant_split(row):
    trPr = row._tr.get_or_add_trPr()
    cantSplit = OxmlElement("w:cantSplit")
    trPr.append(cantSplit)


def table(headers, rows, widths):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    hdr = t.rows[0].cells
    for i, text in enumerate(headers):
        shade(hdr[i], "EAF1FB")
        set_cell(hdr[i], text, bold=True, size=9, color="1E3A8A")
    for row in rows:
        cells = t.add_row().cells
        for i, text in enumerate(row):
            set_cell(cells[i], str(text), size=9)
    for row in t.rows:
        for i, w in enumerate(widths):
            row.cells[i].width = Cm(w)
        set_cant_split(row)
    set_repeat_header(t.rows[0])
    doc.add_paragraph().paragraph_format.space_after = Pt(2)
    return t


def callout(text, fill="F3F7FF", border="93C5FD"):
    t = doc.add_table(rows=1, cols=1)
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = t.rows[0].cells[0]
    cell.width = Cm(16.5)
    shade(cell, fill)
    cell.text = ""
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(2)
    set_run(p.add_run(text), size=10, bold=False, color="1E3A8A")
    set_cant_split(t.rows[0])
    doc.add_paragraph().paragraph_format.space_after = Pt(2)


def hyperlink(paragraph, url, text):
    part = paragraph.part
    r_id = part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)
    hl = OxmlElement("w:hyperlink")
    hl.set(qn("r:id"), r_id)
    new_run = OxmlElement("w:r")
    rPr = OxmlElement("w:rPr")
    rFonts = OxmlElement("w:rFonts")
    rFonts.set(qn("w:ascii"), FONT)
    rFonts.set(qn("w:hAnsi"), FONT)
    rFonts.set(qn("w:eastAsia"), FONT)
    rPr.append(rFonts)
    color = OxmlElement("w:color")
    color.set(qn("w:val"), "1D4ED8")
    rPr.append(color)
    u = OxmlElement("w:u")
    u.set(qn("w:val"), "single")
    rPr.append(u)
    sz = OxmlElement("w:sz")
    sz.set(qn("w:val"), "19")
    rPr.append(sz)
    new_run.append(rPr)
    t = OxmlElement("w:t")
    t.text = text
    new_run.append(t)
    hl.append(new_run)
    paragraph._p.append(hl)


def link_line(label, url, tail=""):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(3)
    set_run(p.add_run(label + "："), bold=True)
    hyperlink(p, url, url)
    if tail:
        set_run(p.add_run(tail))
    return p


# ---------------- cover/title ----------------
p = para("AI 英语教学工作流", size=24, bold=True, color="0F172A", space_after=2)
p = para("2026 年度「创新奖」申报梳理", size=15, bold=True, color="1D4ED8", space_after=6)
para("项目：AI 英语教学工作流（阅读出题 · 词汇组卷 · 学生练习与巩固）", size=10, color="374151", space_after=2)
para("申报人：待填　·　学部/团队：待填　·　草稿：2026-12-24", size=10, color="6B7280", space_after=10)

callout("本稿按「AI 英语教学工作流」整体梳理，三个模块均已上线并在真实教学场景中运行：阅读出题（Smart Worksheet Generator）、词汇组卷（VocabForge AI）、学生练习与巩固（VocabQuiz）。如本次只申报其中部分，可按模块删减；请先确认申报范围与申报人/团队信息。")

# ---------------- 1 ----------------
h("一、通知要求对照", 1)
table(
    ["要求", "通知原文要点", "本项目对应"],
    [
        ["申报对象", "全体教职工均可申报；个人、团队或学部推荐均可；评选不看入职时间长短", "建议以个人或英语组团队申报（待确认）；项目自 2026-05 起持续迭代"],
        ["申报内容", "申报项目须已实施（含小范围试点），并已产生实际效果或经过实践检验", "三个工具均已上线：VocabQuiz（2026-05 起）、SWG 与 VocabForge（2026-06 起）"],
        ["评审·影响力", "重点考量：①已产生的直接效果；②经过初步验证的效果；③可预期的潜在影响；④对学校及他人的推广与启发价值", "VocabQuiz 已有真实使用数据；SWG / VocabForge 有完整使用链路与工程验证；教师计时对比、阅读卷前后测待补"],
        ["评审·创新性", "具有原创性或显著改进，体现新思路、新方法", "AI 生成 + 规则校验 + 教师审校的工作流；阅读、词汇、学生练习三环衔接；掌握可计算"],
        ["评审·可持续性、实用性", "仅作参考，不作为硬性门槛", "已稳定运行 6–7 个月；单台 2 核 2G 云服务器 + SQLite；无需额外采购"],
        ["提交方式", "2027-01-11（周一）24:00 前发送至 hr@olivedu.com，主题「创新奖申报+申报人姓名」", "材料自拟、简洁；建议说清三件事：项目是什么、怎么做的、带来了什么实际改变"],
    ],
    [2.6, 6.2, 7.7],
)

# ---------------- 2 ----------------
h("二、项目定位", 1)
h("一句话定位（三选一，建议用 A）", 2)
rich([("A（推荐）　", {"bold": True, "color": "1D4ED8"}), ("以三套自研工具为载体，把 AI 融入「阅读出题 / 词汇组卷 → 教师审校 → 学生练习 → 掌握度反馈 → 针对性巩固」全流程，构建可复制的 AI 英语教学工作流，减轻教师出题与批改负担，提升学生掌握与巩固。", {})])
rich([("B（短）　", {"bold": True}), ("面向英语教学全流程的 AI 工作流：内容生成、题型编排、审校校验、学生练习与学情反馈。", {})])
rich([("C（口号）　", {"bold": True}), ("老师少出题，学生多练习，学习有迹可循。", {})])

h("要解决的三类问题", 2)
bullet("教师侧：阅读卷的摘要、选择、语法、写作题要逐题编写；词汇卷要多题型、多版本；排版、答案页、作业与考试统计重复劳动多。")
bullet("学生侧：背了就忘、会认不会用；缺少分层练习与及时反馈；错题难以沉淀；碎片时间缺少坚持动力。")
bullet("教学管理：学生掌握情况、学习时长与错题分布不透明；作业与考试难以形成闭环；优质题目与词集难以复用。")

h("工作流全景", 2)
callout("输入语篇 / 词表　→　AI 生成分层练习　→　教师审校 / 编辑　→　纸质、PDF 或在线发布　→　学生练习 / 自动判分　→　掌握度与错题反馈　→　下一轮针对性教学", fill="EEF6FF")
table(
    ["环节", "工具", "做什么", "当前证据（截至 2026-12-24）"],
    [
        ["阅读出题", "Smart Worksheet Generator", "文章 → 8 类内容 + 答案键；A2–C1；单题重生；打印 / PDF / HTML / 交互", "278 项测试；104 次提交；生产 427bad9d；已上线 comprequiz.chao.asia"],
        ["词汇组卷", "VocabForge AI", "词表 → 10 种题型、1–3 套平行卷；师生双版 PDF", "77 项测试；116 次提交；Ver 2 / 2026.12；已上线 vocabforge-ai.chao.asia"],
        ["学生练习与巩固", "VocabQuiz", "多题型练习、三条件掌握、错题与间隔复习、作业与在线考试、教师数据看板", "636 名学生、32,206 次练习、608,177 条作答、21 个教师账号；vocab.chao.asia"],
        ["（可扩展）", "听力 / 试题讲解等", "AI 生成听力材料、讲解页面", "本次不展开；如纳入需另补数据"],
    ],
    [2.3, 3.5, 5.6, 5.1],
)

# ---------------- 3 ----------------
h("三、怎么做的：三个模块，一条工作流", 1)

h("3.1 阅读出题：Smart Worksheet Generator", 2)
para("定位：把一篇英语文章变成可直接使用的阅读练习卷。")
bullet("输入与生成：粘贴文章，选择 A2 / B1 / B2 / C1；按需勾选 Summary、逻辑选择、句子插入、语法拆解与写作工坊，生成 8 类内容与完整答案键。")
bullet("内容覆盖：摘要填空（恰好 5 空）、10 道阅读理解选择、2 道 TOEFL 式句子插入（可选）、2 个长难句拆解、4 道句子扩展、5 个关键词 + 模型段、4 个 Q&A + 完整答案、1 个批判性思维 + 完整答案。")
bullet("AI 接入：DeepSeek（V4 Pro 默认 / V4 Flash / V4 Flash Vision）、Kimi、自定义 OpenAI 兼容接口；API Key 与项目保存在本机，模型调用经代理兜底。")
bullet("质量护栏：分板块规则校验与自动重写；B2 固定十题蓝图与共享证据地图；干扰项与正确项词数差 ≤2；答案位置随机分布并保持 A/B/C/D 平衡；句子插入歧义防护；单题 ↻ 重生（最多 3 次质量重试、一步 Undo）。")
bullet("输出：编辑 / 打印标准 / 打印紧凑 / 交互四种视图；打印、PDF、自包含 HTML 三种输出；亮/暗主题，试卷与打印固定白纸黑字。")
bullet("工程证据：278 项自动化测试、27 个测试文件全部通过；104 次提交（2026-06-05 → 2026-11-02）；生产版本 427bad9d；0 个外部 CDN 依赖。")
link_line("在线地址", "https://comprequiz.chao.asia/")
para("近况页：SmartWorksheetGenerator_当前版本近况_2026-12-24.html（工作区根目录）", size=9.5, color="1D4ED8")

h("3.2 词汇组卷：VocabForge AI", 2)
para("定位：把教师手里的词表变成可直接印的词汇试卷。")
bullet("输入与生成：5–60 个词；10 种题型任意组合（语境填空、同义/反义、句子改写、词库填空、段落填空、乱序句、创意写作、词形变化、中译英、四选一）；每题型可单独设题数与难度；生成 1–3 套平行卷。")
bullet("审校与交付：逐题编辑与重生成；词锁定、题型内去重、段落填空词库/答案一致性校验；有问题的题默认拦住导出；一键导出学生版（隐藏答案）与教师版（带答案页）PDF。")
bullet("产品形态：Web + Electron 桌面版同源；DeepSeek V4 Flash / Pro；API Key 与数据本地保存；2026-06 至 2026-12 共 116 次提交、77 项自动化测试。")
bullet("最新近况（2026-12）：Paragraph Cloze 段落填空上线，每段 4–5 空、独立词库；长卷完整显示、题型内不重复用词、逐题重生、每题型题数与难度覆盖。")
link_line("在线地址", "https://vocabforge-ai.chao.asia/")

h("3.3 学生练习与巩固：VocabQuiz", 2)
para("定位：把“老师出完题”接到“学生到底掌握没有”。")
bullet("内容资产：970 套词集、31,654 个词条（教材 EIM / Reflect Reading 与 KET / PET / FCE / TOEFL / IELTS / P / SAT 等）；466 套 / 15,992 个词条已做 AI 增强；17,860 条预生成英音 MP3。")
bullet("学生端：多题型练习（四选一、配对、拼写、同义词、填空、混合等）、三条件掌握（识记 / 拼写 / 语境判官）、错题复习、间隔复习、代币 / 抽卡 / 排行榜。")
bullet("AI 实时出题：语境判官、语境拼图、语境侦探按词集实时生成；AI 是主线功能，而非后期附加。")
bullet("教师端：班级与学员进度、学习时长、最近活动；作业（多词集、任务、截止、完成度）；在线考试（防作弊、切屏惩罚、逐题计时、重考、成绩报告）。")
bullet("运行数据（2026-12-24 生产库）：636 名学生、21 个教师账号、34 个班级；32,206 次学习场次、608,177 条作答；151 个作业 / 453 人次完成；4 场在线考试 / 108 人次参与；1,218 条抽卡记录。")
bullet("技术与运维：阿里云 ECS（2 核 2G）+ Express + SQLite；每日自动备份；5 个大版本、506+ 次提交、40 次数据结构升级。")
link_line("在线地址", "https://vocab.chao.asia/")

# ---------------- 4 ----------------
h("四、带来了什么实际改变", 1)
para("建议评审最关心“改变了什么”。下面先列出已有、可核对的证据；没有实测的时长与前后测，不写具体数字，按第七节补齐。")

h("4.1 教师端：把重复劳动交给工作流", 2)
bullet("阅读出题：从“读文章 → 逐题编写 → 排版 → 做答案”变为“一次生成 → 审校 → 导出”；单题重生让老师只修有问题的题，不必整卷返工。")
bullet("词汇组卷：一批词表生成 1–3 套平行卷、最多 10 种题型，师生双版 PDF 一次导出；词锁定、去重、导出闸门减少返工。")
bullet("词汇与作业：466 套 / 15,992 个词条由 AI 批量增强；151 个作业、4 场在线考试的布置、完成与成绩都在线完成。")
rich([("待补：", {"bold": True, "color": "B45309"}), ("请 2–3 位实际使用的教师记录「以前手工出一套卷 / 整理一套词条 / 批改统计」与「现在用工作流」的耗时对比，形成 1 张前后对比表。没有实测就不写具体分钟数。", {})])

h("4.2 学生端：更多练习、更快反馈、更清楚的掌握", 2)
bullet("VocabQuiz 的真实使用：636 个学生账号，519 人学过，近 30 天活跃 365 人；累计 32,206 次学习场次、608,177 条作答。")
bullet("增长趋势（近 60 天）：2026-10 96 场 / 18 人 → 2026-11 1,552 场 / 132 人 → 2026-12（截至 24 日）11,393 场 / 360 人。")
bullet("掌握判定：识记 + 拼写 + 语境判官三条件；错题复习与间隔复习把“背过了”推进到“达到标准”；教师端可看到掌握矩阵与高频错误。")
bullet("阅读练习：SWG 生成纸质卷、PDF 与交互答题页，学生可即时看到选择题/填空判分；阅读卷的使用规模与前后测数据待补。")
rich([("待补：", {"bold": True, "color": "B45309"}), ("选一个班做同词集 / 同文章前后测，或对比使用前后同一批题的测试成绩；从 VocabQuiz 生产库导出真实数据。", {})])

h("4.3 教学管理：从“看不见”到“看得见”", 2)
bullet("34 个班级、21 个教师账号；13 位教师带班，8 位实际布置过作业；作业完成度、学习时长、最近活动与考试成绩可在同一教师端查看。")
bullet("在线考试提供防作弊、逐题计时、重考与成绩报告，考试过程与结果可追溯。")
bullet("词集、文章与项目可保存复用；同一篇文章可反复生成多套题，同一批词可生成多套平行卷。")

h("4.4 规模与增长（可写进材料）", 2)
table(
    ["维度", "数据（2026-12-24）", "口径 / 来源"],
    [
        ["学生使用", "636 个账号；519 人学过；近 30 天活跃 365 人", "VocabQuiz 生产库统计"],
        ["练习规模", "32,206 次学习场次；608,177 条作答", "VocabQuiz 生产库统计"],
        ["教师与组织", "21 个教师账号；34 个班级；13 位带班、8 位布置过作业", "VocabQuiz 生产库统计"],
        ["内容资产", "970 套词集 / 31,654 个词条；466 套 / 15,992 个词条 AI 增强；17,860 条英音 MP3", "VocabQuiz 生产库统计"],
        ["作业与考试", "151 个作业 / 453 人次完成；4 场在线考试 / 108 人次；6 份试卷 / 18 次生成", "VocabQuiz 生产库统计"],
        ["增长（Nov 16 → Dec 24）", "学生 515 → 636；场次 24,291 → 32,206；作答 459,368 → 608,177", "2026-11-16 备份快照与 2026-12-24 生产统计"],
        ["阅读出题", "278 项测试；104 次提交；生产 427bad9d；8 类内容、4 档难度", "项目仓库 / 2026-12-24 复核"],
        ["词汇组卷", "10 种题型；1–3 套平行卷；77 项测试；116 次提交", "VocabForge 2026.12 近况页"],
    ],
    [3.1, 8.4, 5.0],
)

# ---------------- 5 ----------------
h("五、创新点（对应「创新性 / 影响力」）", 1)
bullet("全流程闭环，不是单点工具：阅读出题、词汇组卷、学生练习三环衔接；教师一个工作流完成“出题—审校—发布—反馈”，不是再买一个聊天机器人。")
bullet("AI 生成 + 确定性校验 + 教师审校：AI 负责初稿与批量内容，规则负责可验证的约束（5 空、十题蓝图、词数差、答案分布、词库一致性、导出闸门），教师保留最终判断。SWG 278 项、VocabForge 77 项自动化测试是这一思路的工程证据。")
bullet("掌握可计算、可追踪：VocabQuiz 用“识记 + 拼写 + 语境判官”三条件判定掌握，配合错题复习、间隔复习与教师端掌握矩阵，把“背过了”变成“达到标准”。")
bullet("分层与个性化：A2–C1 四档；同一批词生成 1–3 套平行卷；SWG 按难度生成不同题型蓝图；VocabForge 支持每题型题数与难度覆盖；教师可锁定必须考的词。")
bullet("低成本、数据可控、可复制：VocabQuiz 单台 2 核 2G 云服务器 + SQLite；SWG 纯 Web + Cloudflare Pages（0 外部 CDN）；VocabForge Web + 桌面；API Key 本地保存；以词集 / 文章为单位可复用到其他年级与学科。")

# ---------------- 6 ----------------
h("六、可持续性与推广价值", 1)
bullet("已运行：VocabQuiz 自 2026-05、SWG 与 VocabForge 自 2026-06 起持续迭代，均已在真实教学场景运行 6–7 个月。")
bullet("成本：VocabQuiz 单台 2 核 2G 云服务器 + SQLite；SWG 走 Cloudflare Pages；VocabForge 可 Web 或本地桌面；无额外 SaaS 采购，模型按量付费。")
bullet("可维护：三套工具都有自动化测试（SWG 278 项、VocabForge 77 项）、版本记录与操作文档；模型可切换，API Key 本地保存，导出物（PDF / HTML）可离线使用。")
bullet("可复制：以词集为单位换一套词表即可复用到其他年级 / 学科（术语、概念、公式词汇）；以文章为单位换一篇文章即可生成新的阅读卷；教师端账号与权限可分配，可配套操作文档与培训。")
bullet("风险与对策：AI 生成错误 → 规则校验 + 教师审校 + 导出闸门；API 成本 / 可用性 → 多提供商 + 代理兜底 + 本地 Key；数据隐私 → 本地存储、学校账号；技术依赖 → 自包含 HTML/PDF 导出。")

# ---------------- 7 ----------------
h("七、申报前要补的清单（截止 2027-01-11 24:00）", 1)
table(
    ["#", "事项", "状态 / 建议"],
    [
        ["1", "申报人 / 团队信息、学部、联系方式", "待填"],
        ["2", "申报范围：三模块全报，还是只报阅读 + 词汇（或单个模块）", "建议全报；如篇幅有限，可按第七节模板删减模块"],
        ["3", "教师减负前后计时对比", "找 2–3 位实际使用的教师做小样本；没有实测不写具体时间"],
        ["4", "学生掌握前后对比", "同词集 / 同文章前后测，或实验班对比；可从 VocabQuiz 导出"],
        ["5", "使用数据导出截图", "VocabQuiz 生产库统计（2026-12-24）；SWG / VocabForge 的实际出卷量需教师侧记录"],
        ["6", "AI 工作流图 + 系统截图 / 30 秒演示", "三份近况页与系统截图已有；建议再录一段 30–60 秒连续操作"],
        ["7", "1–2 个师生使用故事", "可选，增强说服力"],
        ["8", "事实与口径核对", "506 是提交数不是版本数；VocabQuiz 试卷生成为模板组卷（非 AI）；AI 实时出题 = 语境判官 / 语境拼图 / 语境侦探"],
    ],
    [1.2, 6.2, 9.1],
)

# ---------------- 8 ----------------
h("八、可直接提交的正文草稿（建议 2–3 页，待补处用【】标注）", 1)
para("以下为按通知「项目是什么 / 怎么做的 / 带来什么实际改变」三件事写的初稿，数据口径见附录；请按最终申报范围删改。", color="6B7280")

para("AI 英语教学工作流：从出题到巩固的教学闭环", size=13, bold=True, color="0F172A", space_after=4)
para("申报人：【姓名】　学部/团队：【英语组 / 学部】　日期：【 】", size=9.5, color="6B7280")

h("一、项目是什么", 3)
para("「AI 英语教学工作流」是一套面向英语教学全流程的自研工具体系，由阅读出题（Smart Worksheet Generator）、词汇组卷（VocabForge AI）和学生练习与巩固（VocabQuiz）三个模块组成。它把「输入文章 / 词表 → AI 生成分层练习 → 教师审校 → 学生练习 / 考试 → 掌握度反馈」串成一条可重复使用的工作流，目标是减轻教师在出题、排版、批改与统计上的重复劳动，同时让学生获得更多分层练习与及时反馈。项目自 2026 年 5 月起陆续上线，已在真实教学中使用。")

h("二、怎么做的", 3)
para("阅读出题：教师粘贴文章，选择 A2–C1 难度与板块，AI 生成摘要填空、逻辑选择、句子插入、语法拆解、句子扩展、关键词段落、Q&A、批判性思维等 8 类内容及完整答案键。系统按板块校验（摘要恰好 5 空、选择题十题蓝图、干扰项与正确项词数差 ≤2、答案随机分布、插入题歧义防护），支持单题重生、直接编辑与一步撤销；教师可打印、导出 PDF 或自包含 HTML，也可切换交互答题视图。")
para("词汇组卷：教师输入 5–60 个词，选择题型、题数与难度，AI 生成 1–3 套平行卷（10 种题型），逐题审校后一键导出学生版与教师版 PDF；支持词表锁定、题型内去重与导出前校验。")
para("学生练习与巩固：VocabQuiz 提供多题型练习、三条件掌握（识记 / 拼写 / 语境判官）、错题复习与间隔复习；教师端可布置作业、组织在线考试，并查看班级掌握矩阵、学习时长与成绩报告。")
para("人机分工：AI 负责生成初稿与批量内容，确定性规则负责校验，教师保留最终编辑与发布权；所有工具都支持人工修改或重生成，避免「AI 写完就直接印」。")

h("三、带来了什么实际改变", 3)
para("教师端：把重复劳动交给工作流，把判断留给教师。VocabQuiz 的 466 套 / 15,992 个词条已由 AI 批量增强；151 个作业、4 场在线考试的布置、完成与成绩在线完成；SWG 与 VocabForge 让一套阅读卷 / 词汇卷从「逐题编写」变成「生成 → 审校 → 导出」。【教师计时对比：待补】")
para("学生端：VocabQuiz 已有 636 个学生账号、519 人学过、近 30 天活跃 365 人；累计 32,206 次学习场次、608,177 条作答；近 60 天从 10 月的 96 场 / 18 人增长到 12 月（截至 24 日）的 11,393 场 / 360 人。阅读卷通过纸质、PDF 与交互答题页进入日常练习；三条件掌握、错题与间隔复习让「掌握」可被记录和追踪。【阅读卷使用量 / 前后测：待补】")
para("管理与推广：VocabQuiz 教师端覆盖 34 个班级、21 个教师账号；班级掌握矩阵、学习时长、最近活动、作业完成度与考试成绩可在同一入口查看，便于及时干预。")

h("四、创新点", 3)
para("（1）全流程闭环：阅读、词汇、学生练习三环衔接，不是单点工具；（2）AI 生成 + 规则校验 + 教师审校，AI 负责初稿、规则负责约束、教师保留判断；（3）掌握可计算：VocabQuiz 用识记 / 拼写 / 语境判官三条件判定掌握；（4）分层与个性化：A2–C1、1–3 套平行卷、按题型设置题数与难度；（5）低成本、数据可控、可复制：单台 2 核 2G 云服务器 + SQLite，API Key 本地保存，自包含 HTML / PDF 可离线使用。")

h("五、可持续与推广", 3)
para("项目自 2026 年 5 月起持续运行 6–7 个月，三套工具均有自动化测试、版本记录与操作文档；模型可切换，导出物可离线使用。以词集 / 文章为单位，可复用到其他年级与学科；可提供操作文档与教师培训。下一步将补齐教师计时、学生前后测，并探索把阅读卷的使用数据接入反馈闭环。")

para("附件：三份近况页、系统截图、30 秒演示视频、VocabQuiz 数据导出截图。", size=9.5, color="6B7280")

# ---------------- 9 ----------------
h("九、提交方式与时间", 1)
bullet("截止：2027 年 1 月 11 日（周一）24:00。")
bullet("邮箱：hr@olivedu.com。")
bullet("邮件主题：创新奖申报+申报人姓名。")
bullet("材料：自拟、简洁明了；建议说清「项目是什么、怎么做的、带来了什么实际改变」。")
bullet("建议附件：3 页以内正文 + 1 张工作流图 + 2–3 张系统截图（或 30 秒演示）。")

# ---------------- appendix ----------------
h("附录：数据口径与核实（写材料时对照）", 1)
table(
    ["对象", "关键数字 / 事实", "日期与来源"],
    [
        ["Smart Worksheet Generator", "8 类生成内容；A2–C1；278 项测试（27 个文件）；104 次提交（2026-06-05 → 2026-11-02）；生产 427bad9d；0 外部 CDN", "项目仓库；测试 2026-12-24 复核；线上 2026-12-24 核验"],
        ["VocabForge AI", "10 种题型；1–3 套平行卷；4 档难度；每批 5–60 词；77 项测试；116 次提交（2026-06 → 2026-12）", "VocabForge 2026.12 近况页；2026-12-24"],
        ["VocabQuiz", "636 学生 / 21 教师 / 34 班级；970 词集 / 31,654 词条；466 套 AI 增强 / 15,992 词条；32,206 场次 / 608,177 作答；151 作业 / 453 人次；4 考试 / 108 人次；1,218 抽卡；17,860 音频", "VocabQuiz 生产库统计，2026-12-24"],
        ["VocabQuiz 增长", "2026-10：96 场 / 18 人；2026-11：1,552 场 / 132 人；2026-12（至 24 日）：11,393 场 / 360 人", "VocabQuiz 生产库统计，2026-12-24"],
        ["VocabQuiz 版本", "5 个大版本；506+ 次提交；40 次数据结构升级；阿里云 ECS 2 核 2G + Express + SQLite", "项目状态页，2026-12-24"],
        ["口径提醒", "506 是提交数不是版本数；VocabQuiz 的「试卷生成」为模板组卷，不是 AI 生成；AI 实时出题为语境判官 / 语境拼图 / 语境侦探", "VocabQuiz 2026-12-24 申报梳理"],
        ["未覆盖", "SWG / VocabForge 无服务端使用统计；教师计时、学生前后测、阅读卷使用量待补", "见第七节清单"],
    ],
    [3.0, 8.5, 5.0],
)

doc.save(OUT)
print("saved", OUT)

const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, BorderStyle, ShadingType, WidthType,
  PageBreak, LevelFormat, Header, Footer, PageNumber } = require('docx');
const fs = require('fs');

// ===== Styles =====
const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 80, bottom: 80, left: 120, right: 120 };

const C = String.fromCodePoint;
const LQ = C(0x201C); // left double quote
const RQ = C(0x201D); // right double quote

function bp(text) {
  return new Paragraph({
    spacing: { line: 360, after: 120 },
    children: [new TextRun({ text, size: 24, font: "SimSun" })]
  });
}

function h1t(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 240 },
    children: [new TextRun({ text, size: 32, bold: true, font: "SimHei", color: "2C3E50" })]
  });
}

function h2t(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 180 },
    children: [new TextRun({ text, size: 28, bold: true, font: "SimHei", color: "2C3E50" })]
  });
}

function h3t(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 120 },
    children: [new TextRun({ text, size: 24, bold: true, font: "SimHei", color: "2C3E50" })]
  });
}

function tbl(headers, rows) {
  const colCount = headers.length;
  const colWidth = Math.floor(9026 / colCount);
  const columnWidths = Array(colCount).fill(colWidth);

  return new Table({
    width: { size: 9026, type: WidthType.DXA },
    columnWidths,
    rows: [
      new TableRow({
        children: headers.map(h => new TableCell({
          borders,
          width: { size: colWidth, type: WidthType.DXA },
          shading: { fill: "2C3E50", type: ShadingType.CLEAR },
          margins: cellMargins,
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: h, bold: true, font: "SimHei", size: 22, color: "FFFFFF" })]
          })]
        }))
      }),
      ...rows.map(row => new TableRow({
        children: row.map(cell => new TableCell({
          borders,
          width: { size: colWidth, type: WidthType.DXA },
          margins: cellMargins,
          children: [new Paragraph({
            children: [new TextRun({ text: cell, size: 22, font: "SimSun" })]
          })]
        }))
      }))
    ]
  });
}

function bul(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { line: 360, after: 60 },
    children: [new TextRun({ text, size: 24, font: "SimSun" })]
  });
}

function el() {
  return new Paragraph({ spacing: { after: 120 }, children: [] });
}

function pgBr() {
  return new Paragraph({ children: [new PageBreak()] });
}

// ===== Content =====
const doc = new Document({
  styles: {
    default: { document: { run: { font: "SimSun", size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "SimHei", color: "2C3E50" },
        paragraph: { spacing: { before: 360, after: 240 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "SimHei", color: "2C3E50" },
        paragraph: { spacing: { before: 280, after: 180 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "SimHei", color: "2C3E50" },
        paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 2 } },
    ]
  },
  numbering: {
    config: [{
      reference: "bullets",
      levels: [{
        level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } }
      }]
    }]
  },
  sections: [
    // ===== Cover =====
    {
      properties: {
        page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } }
      },
      children: [
        el(), el(), el(), el(), el(),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 200 },
          children: [new TextRun({ text: C(0x300A)+"中国新闻传播史"+C(0x300B)+"课程实践作业", size: 28, font: "SimHei", color: "7F8C8D" })]
        }),
        el(), el(),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 400 },
          children: [new TextRun({ text: "错题生花", size: 56, bold: true, font: "SimHei", color: "2C3E50" })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 200 },
          children: [new TextRun({ text: "四六级错题归因与自适应强化练习网页", size: 32, bold: true, font: "SimHei", color: "2C3E50" })]
        }),
        el(),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 200 },
          children: [new TextRun({ text: "作品说明文档", size: 28, font: "SimHei", color: "E74C3C" })]
        }),
        el(), el(), el(),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 100 },
          children: [new TextRun({ text: "小组：错题生花小组  |  班级：24新闻1班", size: 24, font: "SimSun" })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 100 },
          children: [new TextRun({ text: "组长：尚美旺  P241012275", size: 24, font: "SimSun" })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 100 },
          children: [new TextRun({ text: "成员：苏国茜  P241012321  |  普姆次增  P241012317", size: 24, font: "SimSun" })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER, spacing: { after: 400 },
          children: [new TextRun({ text: "2025-2026学年 第2学期", size: 24, font: "SimSun" })]
        }),
      ]
    },

    // ===== Body =====
    {
      properties: {
        page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } }
      },
      headers: {
        default: new Header({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "2C3E50", space: 1 } },
            children: [new TextRun({ text: "错题生花"+C(0x2014)+C(0x2014)+"四六级错题归因与自适应强化练习网页", size: 18, font: "SimHei", color: "95A5A6" })]
          })]
        })
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: C(0x7B2C)+" ", size: 18, font: "SimSun", color: "95A5A6" }),
              new TextRun({ children: [PageNumber.CURRENT], size: 18, font: "SimSun", color: "95A5A6" }),
              new TextRun({ text: " "+C(0x9875), size: 18, font: "SimSun", color: "95A5A6" }),
            ]
          })]
        })
      },
      children: [
        // === Part 1 ===
        h1t("一、选题与真实需求回顾"),

        h2t("1.1 真实需求来源"),
        bp("本作品的真实需求源于小组成员备考大学英语四六级的切身经历。备考过程中，我们反复遭遇以下痛点："),
        bul("形近词反复混淆：像 affect/effect、adapt/adopt/adept、principal/principle 等形近词，背词表根本分不清，只有做题时选错、看解析对比，经过两三次"+LQ+"犯错-纠错"+RQ+"循环才能真正区分。"),
        bul("语境记忆优于被动背诵：不认识的单词只在题目中犯错时才能形成深刻印象。认知科学中的"+LQ+"测试效应（Testing Effect）"+RQ+"研究证实：主动回忆比被动阅读的记忆效果好得多，效应量在 0.50-0.70 之间。"),
        bul("错题缺乏归因和复练：做完题后不知道错误是词汇不认识、语法结构没搞懂，还是逻辑推断出问题，无法针对性补强。整理了错题但只看不练，"+LQ+"以为懂了"+RQ+"下次还是选错。"),

        h2t("1.2 需求验证"),
        bp("通过深度访谈两位备考同学，交叉验证了需求的普遍性："),
        bul("同学 A（"+LQ+"会做但做不快"+RQ+"型）：时间压力下暴露"+LQ+"熟练度不足"+RQ+"和"+LQ+"应试技巧缺失"+RQ+"，现有工具只对答案不分析"+LQ+"为什么慢"+RQ+"。"),
        bul("同学 B（"+LQ+"碎片备考+标记法"+RQ+"型）：已自发做归因标记，但"+LQ+"找同类题练手"+RQ+"需自己搜索，耗时且不精准。粗心类错误重复出现，缺乏专门强化机制。"),

        h2t("1.3 现有方案与差距"),
        bp("我们调研了四款主流备考工具，发现没有一个能形成"+LQ+"做题"+C(0x2192)+"归因"+C(0x2192)+"针对薄弱点再练"+C(0x2192)+"掌握"+RQ+"的完整闭环："),
        tbl(
          ["现有方式", "优势", "不足"],
          [
            ["刷真题", "题型标准、解析详细", "数量有限（每年仅2套），错题缺乏后续强化机制"],
            ["手动错题本", "能回顾错误", "整理费时，大多无法坚持；只看不练记忆效果差"],
            ["墨墨背单词", "间隔重复算法科学", "仅覆盖单词，不涉及阅读、翻译等综合题型；归因只有"+LQ+"认识/忘记"+RQ+"三级"],
            ["星火英语APP", "题型标准，有解析", "错题本仅收藏不复练；题库固定不可扩展；无深度归因分析"],
            ["ChatGPT", "灵活，可自定义内容", "题型格式难严格对标四六级；难度不可控；无答题交互和错题追踪"],
          ]
        ),

        h2t("1.4 核心差异化价值"),
        bp("本作品将间隔重复机制从单词维度拓展到四六级全题型维度，同时用结构化 Prompt 模板确保题型规范，填补了"+LQ+"错题归因"+C(0x2192)+"自适应复练"+RQ+"这一现有产品都不覆盖的空白。"),

        pgBr(),

        // === Part 2 ===
        h1t("二、功能说明"),

        h2t("2.1 产品形态"),
        bp("单页 Web 应用（SPA），响应式设计，支持 PC 和移动端浏览器使用。部署于 GitHub Pages，无需安装，浏览器即用。"),

        h2t("2.2 核心功能模块"),
        h3t("（1）材料输入模块"),
        bp("支持用户粘贴英文文本或上传 TXT 文件。可设置目标级别（四级/六级）和题型组合（仔细阅读/选词填空/长篇匹配/段落翻译）。系统自动识别材料主题与关键词，作为后续出题的依据。"),

        h3t("（2）AI 题目生成模块"),
        bp("根据输入材料，模拟 AI 生成符合四六级标准题型的试题。采用关键词匹配+题库模板机制，确保题型格式规范、难度对标四六级要求。支持四种标准题型：选词填空（15选10）、长篇匹配（段落信息匹配）、仔细阅读（单项选择）、段落翻译（中译英，配参考译文）。"),

        h3t("（3）在线答题模块"),
        bp("交互式答题界面，支持点击选择、单词拖拽填空、段落匹配和信息输入等多种交互方式。每种题型有专属的答题界面。提交后即时判分并显示对错反馈。"),

        h3t("（4）错题归因模块（核心差异化）"),
        bp("AI 分析每道错题的出错原因，归类到四级知识点体系：词汇类（V）"+C(0x2014)+C(0x2014)+"核心词义辨析、固定搭配、熟词生义、形近词混淆；语法类（G）"+C(0x2014)+C(0x2014)+"从句结构、时态语态、虚拟语气、非谓语动词；逻辑类（Lo）"+C(0x2014)+C(0x2014)+"因果推断、指代关系、主旨概括、过度推断；长难句类（S）"+C(0x2014)+C(0x2014)+"嵌套从句、省略句、倒装结构。生成个性化"+LQ+"错因报告"+RQ+"，包含错因分析和改进建议。"),

        h3t("（5）自适应强化模块（核心差异化）"),
        bp("基于错题归因结果，系统自动针对薄弱知识点生成新的同类题型进行强化练习。采用间隔重复策略：错后即时练"+C(0x2192)+"1天后复练"+C(0x2192)+"3天后再练。每个知识点有四档掌握度标签：未练习"+C(0x2192)+"易错"+C(0x2192)+"基本掌握"+C(0x2192)+"已掌握。所有数据本地存储，保护用户隐私。"),

        h3t("（6）学习仪表盘"),
        bp("可视化展示学习进度：知识点掌握度雷达图（词汇/语法/逻辑/长难句四个维度）、练习正确率趋势图（最近10次练习批次）、薄弱知识点排行、练习统计（总次数、正确率、已掌握数、待强化数）。"),

        pgBr(),

        // === Part 3 ===
        h1t("三、技术说明"),

        h2t("3.1 前端技术栈"),
        tbl(
          ["模块", "技术选型", "说明"],
          [
            ["前端框架", "Vue 3 + Vite", "Composition API，组件化开发，构建速度快"],
            ["UI 组件库", "Element Plus", "成熟的 Vue 3 组件库，提供按钮、表单、消息提示等"],
            ["数据可视化", "ECharts 5.5", "雷达图和折线图，呈现学习进度"],
            ["数据存储", "localStorage", "练习记录、错题数据、掌握度状态存本地，无需后端"],
            ["部署平台", "GitHub Pages", "免费静态部署，全球 CDN 加速"],
            ["构建工具", "Vite 5", "快速热更新，生产环境优化打包"],
          ]
        ),

        h2t("3.2 数据来源"),
        bp("题库基于对四六级真题命题规律的研究自主构建，涵盖 15+ 道仔细阅读题、选词填空题、长篇匹配题和翻译题，按 V/G/Lo/S 四级知识点体系分类。题型格式参照四六级官方样题要求设计。"),

        h2t("3.3 AI 工具使用说明"),
        bp("本作品在以下环节使用了 AI 技术（演示版采用 Mock AI 引擎，预留真实 API 接口）："),
        bul("题目生成：Mock AI 基于关键词匹配算法从题库中选取最匹配输入材料的题目，真实生产环境将调用大语言模型 API（通义千问/文心一言等），通过结构化 Prompt 模板 + JSON Schema 约束输出格式。"),
        bul("错题归因：AI 分析用户错误选项，判断出错原因并归类到四级知识点体系（V/G/Lo/S），生成个性化错因报告。"),
        bul("自适应出题：基于归因结果，AI 针对薄弱知识点从强化题库中生成新的针对性试题，采用间隔重复策略安排练习时间。"),

        h2t("3.4 架构设计"),
        bp("采用纯前端架构，零后端依赖。所有数据处理在浏览器端完成，数据存储在 localStorage 中（含练习历史、错题日志、掌握度状态、间隔重复队列四个数据模型）。组件化设计使每个功能模块（材料输入、答题、归因、强化、仪表盘）可独立开发和测试。"),

        pgBr(),

        // === Part 4 ===
        h1t("四、分工说明"),
        tbl(
          ["角色", "姓名", "学号", "主要分工"],
          [
            ["组长", "尚美旺", "P241012275", "选题确定与论证；前端内容总体搭建（Vue 3 项目架构、全部 6 个核心模块组件开发、状态管理、数据流设计）；题库构建与 Mock AI 引擎开发；作品部署上线；作品说明文档撰写"],
            ["成员", "苏国茜", "P241012321", "选题调研与筛选；竞品分析数据搜集；可视化设计（仪表盘布局、雷达图样式、色彩方案）；题库内容补充"],
            ["成员", "普姆次增", "P241012317", "选题调研与汇总；需求访谈执行；产品功能测试与反馈；准备期末汇报 PPT 材料"],
          ]
        ),
        el(),
        bp("实际开发过程中，三位成员紧密协作。组长负责技术实现主线，苏国茜负责设计和调研，普姆次增负责测试与汇报准备。所有成员均参与了实践一调研和中期汇报材料的准备。"),

        pgBr(),

        // === Part 5 ===
        h1t("五、反思与改进"),

        h2t("5.1 开发中遇到的问题与解决方式"),
        tbl(
          ["问题", "解决方案"],
          [
            ["四种题型的交互方式差异大，选词填空需要"+LQ+"从15选10"+RQ+"的拖拽/点击交互，长篇匹配需要"+LQ+"段落对标题"+RQ+"的匹配，翻译需要文本输入评估", "为每种题型设计专属交互组件，选词填空用点击词库-填入空格的交互，长篇匹配用按钮式选择，翻译用文本框输入+参考译文对比"],
            ["Mock AI 出题需模拟真实 AI 的"+LQ+"根据材料生成相关题目"+RQ+"的效果", "设计关键词匹配算法，从材料中提取关键概念，在题库中匹配最相关的题目，未匹配时随机抽取补充"],
            ["间隔重复需要跟踪每个知识点的练习时间和掌握状态", "设计完整的 localStorage 数据模型，包括练习历史、错题日志、掌握度状态、间隔重复队列四个维度，实现增量更新和查询"],
            ["ECharts 图表在 Vue 3 生命周期中需要正确初始化", "使用 onMounted + nextTick 确保 DOM 挂载后再初始化图表，添加 resize 监听适配响应式布局"],
          ]
        ),

        h2t("5.2 后续可改进的方向"),
        bul("接入真实 AI API：当前使用 Mock AI 演示核心流程，接入通义千问或文心一言 API 后可实现真正基于输入材料生成新题和深度归因分析。"),
        bul("题库动态扩展：当前题库为预构建，后续可实现用户上传材料后 AI 实时生成新题并自动入库。"),
        bul("语音练习模式：增加听力题型支持，覆盖四六级全部题型。"),
        bul("云端同步：引入后端服务，实现多设备数据同步和学习进度跨端共享。"),
        bul("社交学习功能：增加错题分享、同学互评和学习排行榜，增强学习动力。"),
        bul("更丰富的可视化：增加知识图谱展示知识点之间的关联关系，追踪长期学习曲线。"),
        bul("移动端 PWA 支持：添加 Service Worker，实现离线使用和 App 安装能力。"),

        h2t("5.3 作品是否解决了最初的真实需求"),
        bp("我们认为，本作品基本回应了实践一立下的真实需求："),
        bul("解决了"+LQ+"做错后不知道为什么错"+RQ+"的痛点：通过四级归因体系（V/G/Lo/S），每题错题都有明确的错因分析和改进建议。"),
        bul("解决了"+LQ+"错题不复练"+RQ+"的痛点：自适应强化模块实现间隔重复策略，自动针对薄弱点生成新题，让用户在犯错的地方反复练习直到记住。"),
        bul("解决了"+LQ+"形近词反复混淆"+RQ+"的痛点：题库中专门设计形近词辨析题目（如 adapt/adopt/adept），强化练习模块也有专项训练。"),
        bul("解决了"+LQ+"练习材料不足"+RQ+"的痛点：通过 AI 出题能力，用户可输入任意学习材料生成新题，不受真题数量限制。"),
        bp("当然，作品仍有改进空间。目前 Mock AI 的出题质量依赖预构建题库，尚未接入真实大语言模型。学习仪表盘的数据需要更多练习积累才能呈现有意义的趋势。这些将在后续迭代中持续优化。"),

        el(), el(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: C(0x2014)+" 全文完 "+C(0x2014), size: 24, font: "SimSun", color: "95A5A6" })]
        }),
      ]
    }
  ]
});

Packer.toBuffer(doc).then(buffer => {
  const outPath = 'c:/Users/尚美旺/WorkBuddy/20260629210221/cuotishenghua/output/作品说明文档_错题生花.docx';
  fs.mkdirSync('c:/Users/尚美旺/WorkBuddy/20260629210221/cuotishenghua/output', { recursive: true });
  fs.writeFileSync(outPath, buffer);
  console.log('OK: ' + outPath);
});

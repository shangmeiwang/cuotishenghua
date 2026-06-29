const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "错题生花小组";
pres.title = "错题生花——期末汇报";

// Color palette
const C = {
  dark: "2C3E50",
  blue: "3498DB",
  red: "E74C3C",
  green: "27AE60",
  orange: "F39C12",
  grey: "7F8C8D",
  light: "ECF0F1",
  white: "FFFFFF",
  darkBg: "1a252f",
};

const FONT = "Microsoft YaHei";
const FONT_EN = "Calibri";

function addBg(slide, color) {
  slide.background = { color };
}

function addShape(slide, type, opts) {
  return slide.addShape(pres.shapes[type], opts);
}

function addText(slide, text, opts) {
  return slide.addText(text, { fontFace: FONT, ...opts });
}

function makeShadow() {
  return { type: "outer", blur: 4, offset: 2, angle: 135, color: "000000", opacity: 0.12 };
}

// =============== SLIDE 1: TITLE ===============
let s1 = pres.addSlide();
addBg(s1, C.dark);
// Decorative top bar
addShape(s1, "RECTANGLE", { x: 0, y: 0, w: 10, h: 0.06, fill: { color: C.blue } });
// Decorative circle
addShape(s1, "OVAL", { x: 8.2, y: 0.8, w: 1.5, h: 1.5, fill: { color: C.blue, transparency: 85 } });
addShape(s1, "OVAL", { x: 0.5, y: 3.5, w: 1.2, h: 1.2, fill: { color: C.blue, transparency: 90 } });

addText(s1, "错题生花", {
  x: 1, y: 1.2, w: 8, h: 1,
  fontSize: 48, bold: true, color: C.white, align: "center"
});
addText(s1, "四六级错题归因与自适应强化练习网页", {
  x: 1, y: 2.3, w: 8, h: 0.6,
  fontSize: 22, color: C.blue, align: "center"
});
addText(s1, "期末作品汇报演示", {
  x: 1, y: 3.2, w: 8, h: 0.5,
  fontSize: 18, color: C.grey, align: "center"
});
// Bottom info
addShape(s1, "RECTANGLE", { x: 0, y: 4.9, w: 10, h: 0.04, fill: { color: C.blue } });
addText(s1, "24新闻1班  错题生花小组  |  尚美旺  苏国茜  普姆次增", {
  x: 1, y: 5.05, w: 8, h: 0.4,
  fontSize: 12, color: C.grey, align: "center"
});

// =============== SLIDE 2: PROBLEM ===============
let s2 = pres.addSlide();
addBg(s2, C.white);
addShape(s2, "RECTANGLE", { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.dark } });
addText(s2, "选题立意：我们为什么要做这个？", {
  x: 0.8, y: 0.15, w: 8.4, h: 0.7,
  fontSize: 28, bold: true, color: C.white
});

// Pain points as cards
const pains = [
  { icon: "01", title: "形近词反复混淆", desc: "affect/effect、adapt/adopt，背词表根本分不清" },
  { icon: "02", title: "错误缺乏归因", desc: "不知道错在词汇/语法/逻辑，无法针对性补强" },
  { icon: "03", title: "错题不复练", desc: "整理了错题只看不练，“以为懂了”下次还错" },
  { icon: "04", title: "练习材料不足", desc: "每年仅2套真题，49%考生反馈无法满足补弱需求" },
];
pains.forEach((p, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = 0.8 + col * 4.6;
  const y = 1.4 + row * 1.6;

  addShape(s2, "RECTANGLE", {
    x, y, w: 4.2, h: 1.3,
    fill: { color: C.light }, shadow: makeShadow()
  });
  addShape(s2, "RECTANGLE", {
    x, y, w: 0.08, h: 1.3,
    fill: { color: C.red }
  });
  addText(s2, p.icon, {
    x: x + 0.3, y: y + 0.1, w: 0.5, h: 0.4,
    fontSize: 20, bold: true, color: C.red
  });
  addText(s2, p.title, {
    x: x + 0.9, y: y + 0.1, w: 3, h: 0.35,
    fontSize: 15, bold: true, color: C.dark
  });
  addText(s2, p.desc, {
    x: x + 0.9, y: y + 0.55, w: 3, h: 0.5,
    fontSize: 12, color: C.grey
  });
});

// =============== SLIDE 3: RESEARCH ===============
let s3 = pres.addSlide();
addBg(s3, C.white);
addShape(s3, "RECTANGLE", { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.dark } });
addText(s3, "需求验证：不只我一个人的问题", {
  x: 0.8, y: 0.15, w: 8.4, h: 0.7,
  fontSize: 28, bold: true, color: C.white
});

// Three interview cards
const interviews = [
  {
    who: "我（组长尚美旺）", type: "备考切身经历",
    pain: "形近词、语境记忆问题 → 需要词汇/语法精准归因+间隔复练",
    color: C.blue
  },
  {
    who: "同学 A", type: "“会做但做不快”型",
    pain: "时间压力下暴露熟练度不足 → 需要限时训练、听力数字专项",
    color: C.red
  },
  {
    who: "同学 B", type: "“碎片备考+标记法”型",
    pain: "归因后找不到同类题练手 → 需要自动匹配新题及变式训练",
    color: C.orange
  },
];
interviews.forEach((iv, i) => {
  const x = 0.5 + i * 3.1;
  const y = 1.4;
  addShape(s3, "RECTANGLE", { x, y, w: 2.8, h: 3.2, fill: { color: C.light }, shadow: makeShadow() });
  addShape(s3, "RECTANGLE", { x, y, w: 2.8, h: 0.06, fill: { color: iv.color } });

  // Circle with number
  addShape(s3, "OVAL", { x: x + 1.0, y: y + 0.4, w: 0.8, h: 0.8, fill: { color: iv.color } });
  addText(s3, String(i + 1), {
    x: x + 1.0, y: y + 0.4, w: 0.8, h: 0.8,
    fontSize: 28, bold: true, color: C.white, align: "center", valign: "middle"
  });
  addText(s3, iv.who, {
    x: x + 0.2, y: y + 1.4, w: 2.4, h: 0.4,
    fontSize: 14, bold: true, color: C.dark, align: "center"
  });
  addText(s3, iv.type, {
    x: x + 0.2, y: y + 1.75, w: 2.4, h: 0.3,
    fontSize: 11, color: C.grey, align: "center", italic: true
  });
  addText(s3, iv.pain, {
    x: x + 0.2, y: y + 2.2, w: 2.4, h: 0.8,
    fontSize: 11, color: C.dark, align: "center"
  });
});

// =============== SLIDE 4: COMPETITIVE ANALYSIS ===============
let s4 = pres.addSlide();
addBg(s4, C.white);
addShape(s4, "RECTANGLE", { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.dark } });
addText(s4, "竞品分析：现有方案都差在哪？", {
  x: 0.8, y: 0.15, w: 8.4, h: 0.7,
  fontSize: 28, bold: true, color: C.white
});

// Table
const rows = [
  [{ text: "", options: { bold: true, fill: { color: C.dark }, color: C.white } },
   { text: "间隔重复", options: { bold: true, fill: { color: C.dark }, color: C.white } },
   { text: "标准题型", options: { bold: true, fill: { color: C.dark }, color: C.white } },
   { text: "错题归因", options: { bold: true, fill: { color: C.dark }, color: C.white } },
   { text: "自适应出题", options: { bold: true, fill: { color: C.dark }, color: C.white } },
   { text: "自定义材料", options: { bold: true, fill: { color: C.dark }, color: C.white } }],
  [{ text: "墨墨背单词", options: { bold: true } }, "✓", "✗", "✗", "✗", "✗"],
  [{ text: "星火英语APP", options: { bold: true } }, "✗", "✓", "✗", "✗", "✗"],
  [{ text: "ChatGPT", options: { bold: true } }, "✗", "✗", "✗", "✗", "✓"],
  [{ text: "新东方APP", options: { bold: true } }, "✗", "✓", "✗", "✗", "✗"],
  [{ text: "错题生花", options: { bold: true, fill: { color: "D5F5E3" }, color: C.green } },
   { text: "✓", options: { fill: { color: "D5F5E3" }, color: C.green } },
   { text: "✓", options: { fill: { color: "D5F5E3" }, color: C.green } },
   { text: "✓", options: { fill: { color: "D5F5E3" }, color: C.green } },
   { text: "✓", options: { fill: { color: "D5F5E3" }, color: C.green } },
   { text: "✓", options: { fill: { color: "D5F5E3" }, color: C.green } }],
];
s4.addTable(rows, {
  x: 0.5, y: 1.4, w: 9.0,
  colW: [1.8, 1.3, 1.3, 1.3, 1.3, 1.3],
  border: { pt: 0.5, color: "BDC3C7" },
  rowH: [0.45, 0.45, 0.45, 0.45, 0.45, 0.55],
  fontFace: FONT,
  fontSize: 13,
  autoPage: false,
});

addText(s4, "核心差异：将间隔重复机制从单词拓展到四六级全题型，填补“错题归因→自适应复练”的空白", {
  x: 0.8, y: 4.6, w: 8.4, h: 0.5,
  fontSize: 15, bold: true, color: C.red, align: "center"
});

// =============== SLIDE 5: OVERVIEW ===============
let s5 = pres.addSlide();
addBg(s5, C.dark);
addText(s5, "作品概览：六大核心模块", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7,
  fontSize: 28, bold: true, color: C.white, align: "center"
});

const modules = [
  { num: "1", title: "材料输入", desc: "粘贴文本/上传TXT\n设置级别与题型" },
  { num: "2", title: "AI出题", desc: "生成四六级标准题型\n词汇/语法/逻辑/长难句" },
  { num: "3", title: "在线答题", desc: "交互式答题界面\n即时判分与反馈" },
  { num: "4", title: "错题归因", desc: "AI分析错因\n归类V/G/Lo/S体系" },
  { num: "5", title: "强化练习", desc: "针对薄弱点出题\n间隔重复策略" },
  { num: "6", title: "学习仪表盘", desc: "雷达图+趋势图\n薄弱知识点排行" },
];
modules.forEach((m, i) => {
  const col = i % 3;
  const row = Math.floor(i / 3);
  const x = 0.5 + col * 3.1;
  const y = 1.4 + row * 2.0;

  // Card background
  addShape(s5, "RECTANGLE", {
    x, y, w: 2.8, h: 1.7,
    fill: { color: "FFFFFF", transparency: 92 },
  });
  // Left accent
  addShape(s5, "RECTANGLE", { x, y, w: 0.06, h: 1.7, fill: { color: C.blue } });

  addText(s5, m.num, {
    x: x + 0.3, y: y + 0.15, w: 0.5, h: 0.4,
    fontSize: 24, bold: true, color: C.blue
  });
  addText(s5, m.title, {
    x: x + 0.8, y: y + 0.15, w: 1.8, h: 0.4,
    fontSize: 18, bold: true, color: C.white
  });
  addText(s5, m.desc, {
    x: x + 0.3, y: y + 0.65, w: 2.2, h: 0.9,
    fontSize: 12, color: "BDC3C7"
  });
});

// =============== SLIDE 6: FEATURE 1 - ATTRIBUTION ===============
let s6 = pres.addSlide();
addBg(s6, C.white);
addShape(s6, "RECTANGLE", { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.dark } });
addText(s6, "核心差异化一：四级错题归因体系", {
  x: 0.8, y: 0.15, w: 8.4, h: 0.7,
  fontSize: 28, bold: true, color: C.white
});

const categories = [
  { code: "V", name: "词汇", color: "E74C3C", desc: "形近词混淆\n熟词生义\n固定搭配\n核心词义辨析", tagBg: "FFE0E0" },
  { code: "G", name: "语法", color: "3498DB", desc: "从句结构\n时态语态\n虚拟语气\n非谓语动词", tagBg: "E0F0FF" },
  { code: "Lo", name: "逻辑", color: "F39C12", desc: "因果推断\n指代关系\n主旨概括\n过度推断", tagBg: "FFF3E0" },
  { code: "S", name: "长难句", color: "8E44AD", desc: "嵌套从句\n省略句\n倒装结构\n分隔修饰", tagBg: "F0E0F0" },
];
categories.forEach((cat, i) => {
  const x = 0.5 + i * 2.4;
  const y = 1.4;
  addShape(s6, "RECTANGLE", { x, y, w: 2.1, h: 3.5, fill: { color: C.light }, shadow: makeShadow() });
  // Header bar
  addShape(s6, "RECTANGLE", { x, y, w: 2.1, h: 0.9, fill: { color: cat.color } });
  addText(s6, cat.code, {
    x, y: y + 0.05, w: 0.7, h: 0.5,
    fontSize: 22, bold: true, color: C.white, align: "center"
  });
  addText(s6, cat.name, {
    x: x + 0.6, y: y + 0.1, w: 1.3, h: 0.7,
    fontSize: 20, bold: true, color: C.white
  });
  // Description
  addText(s6, cat.desc, {
    x: x + 0.2, y: y + 1.2, w: 1.7, h: 1.8,
    fontSize: 12, color: C.dark
  });
});

// =============== SLIDE 7: FEATURE 2 - REINFORCEMENT ===============
let s7 = pres.addSlide();
addBg(s7, C.white);
addShape(s7, "RECTANGLE", { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.dark } });
addText(s7, "核心差异化二：自适应间隔重复", {
  x: 0.8, y: 0.15, w: 8.4, h: 0.7,
  fontSize: 28, bold: true, color: C.white
});

// Flow diagram
const flowSteps = [
  { text: "做题", sub: "输入材料\nAI生成题目", color: C.blue },
  { text: "答错", sub: "即时判分\n标记错误", color: C.red },
  { text: "归因", sub: "V/G/Lo/S\n四级分析", color: C.orange },
  { text: "再练", sub: "针对薄弱点\n生成新题", color: C.green },
  { text: "掌握", sub: "间隔复练\n1天/3天/7天", color: "8E44AD" },
];
flowSteps.forEach((fs, i) => {
  const x = 0.3 + i * 1.9;
  const y = 1.5;
  addShape(s7, "OVAL", { x: x + 0.25, y, w: 1.4, h: 1.4, fill: { color: fs.color } });
  addText(s7, fs.text, {
    x: x + 0.25, y: y + 0.35, w: 1.4, h: 0.5,
    fontSize: 18, bold: true, color: C.white, align: "center"
  });
  addText(s7, fs.sub, {
    x: x, y: y + 1.5, w: 1.9, h: 0.7,
    fontSize: 10, color: C.grey, align: "center"
  });
  // Arrow (except last)
  if (i < 4) {
    addText(s7, "→", {
      x: x + 1.55, y: y + 0.4, w: 0.3, h: 0.3,
      fontSize: 20, bold: true, color: C.grey
    });
  }
});

// Mastery levels
addText(s7, "掌握度追踪：未练习 → 易错 → 基本掌握 → 已掌握", {
  x: 1, y: 3.8, w: 8, h: 0.4,
  fontSize: 14, bold: true, color: C.dark, align: "center"
});

// =============== SLIDE 8: TECH ===============
let s8 = pres.addSlide();
addBg(s8, C.white);
addShape(s8, "RECTANGLE", { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.dark } });
addText(s8, "技术实现：前端技术与 AI 运用", {
  x: 0.8, y: 0.15, w: 8.4, h: 0.7,
  fontSize: 28, bold: true, color: C.white
});

const techs = [
  { icon: "V3", title: "Vue 3 + Vite", desc: "Composition API\n组件化架构" },
  { icon: "EP", title: "Element Plus", desc: "UI 组件库\n按钮/表单/布局" },
  { icon: "EC", title: "ECharts 5", desc: "数据可视化\n雷达图+趋势图" },
  { icon: "AI", title: "Mock AI", desc: "关键词匹配\n智能出题+归因" },
  { icon: "LS", title: "localStorage", desc: "数据持久化\n4个数据模型" },
  { icon: "GH", title: "GitHub Pages", desc: "静态部署\n无需服务器" },
];
techs.forEach((t, i) => {
  const col = i % 3;
  const row = Math.floor(i / 3);
  const x = 0.5 + col * 3.2;
  const y = 1.3 + row * 2.0;
  addShape(s8, "RECTANGLE", { x, y, w: 2.8, h: 1.7, fill: { color: C.light }, shadow: makeShadow() });
  addShape(s8, "RECTANGLE", { x, y, w: 0.08, h: 1.7, fill: { color: C.blue } });

  addText(s8, t.icon, {
    x: x + 0.3, y: y + 0.15, w: 0.6, h: 0.4,
    fontSize: 16, bold: true, color: C.blue
  });
  addText(s8, t.title, {
    x: x + 0.9, y: y + 0.15, w: 1.7, h: 0.4,
    fontSize: 14, bold: true, color: C.dark
  });
  addText(s8, t.desc, {
    x: x + 0.3, y: y + 0.65, w: 2.2, h: 0.9,
    fontSize: 12, color: C.grey
  });
});

addText(s8, "* Mock AI 预留真实 API 接口，可接入通义千问 / 文心一言 / OpenAI", {
  x: 0.8, y: 5.25, w: 8.4, h: 0.3,
  fontSize: 10, color: C.grey, align: "center", italic: true
});

// =============== SLIDE 9: DEMO FLOW ===============
let s9 = pres.addSlide();
addBg(s9, C.white);
addShape(s9, "RECTANGLE", { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.dark } });
addText(s9, "作品演示流程", {
  x: 0.8, y: 0.15, w: 8.4, h: 0.7,
  fontSize: 28, bold: true, color: C.white
});

const demoFlow = [
  { step: "Step 1", title: "输入材料", desc: "粘贴英文文章或上传TXT文件，选择四级/六级和题型组合" },
  { step: "Step 2", title: "AI 生成题目", desc: "系统根据材料关键词匹配题库，生成四六级标准题型试题" },
  { step: "Step 3", title: "在线作答", desc: "交互式答题：单选点击、选词填空、长篇匹配、翻译输入" },
  { step: "Step 4", title: "错题归因", desc: "AI 分析每道错题原因，归类到V/G/Lo/S知识点体系" },
  { step: "Step 5", title: "强化练习", desc: "针对薄弱知识点生成新题，间隔重复直到掌握" },
  { step: "Step 6", title: "学习仪表盘", desc: "雷达图+趋势图+薄弱排行，全方位追踪学习进度" },
];
demoFlow.forEach((d, i) => {
  const y = 1.15 + i * 0.72;
  // Background stripe (alternating)
  addShape(s9, "RECTANGLE", {
    x: 0.3, y, w: 9.4, h: 0.65,
    fill: { color: i % 2 === 0 ? C.light : C.white }
  });
  addShape(s9, "RECTANGLE", {
    x: 0.3, y, w: 0.08, h: 0.65,
    fill: { color: [C.blue, C.red, C.orange, C.green, "8E44AD", C.blue][i] }
  });
  addText(s9, d.step, {
    x: 0.6, y: y + 0.05, w: 0.8, h: 0.35,
    fontSize: 14, bold: true, color: C.grey
  });
  addText(s9, d.title, {
    x: 1.5, y: y + 0.05, w: 1.5, h: 0.35,
    fontSize: 14, bold: true, color: C.dark
  });
  addText(s9, d.desc, {
    x: 3.0, y: y + 0.05, w: 6.4, h: 0.55,
    fontSize: 12, color: C.grey
  });
});

// =============== SLIDE 10: RESULTS & REFLECTION ===============
let s10 = pres.addSlide();
addBg(s10, C.dark);
addText(s10, "效果与反思", {
  x: 0.8, y: 0.3, w: 8.4, h: 0.7,
  fontSize: 32, bold: true, color: C.white, align: "center"
});

// What we solved
addText(s10, "已解决的问题", {
  x: 0.5, y: 1.2, w: 4.2, h: 0.4,
  fontSize: 18, bold: true, color: C.blue
});
const solved = [
  "✓ 做错后知道为什么错（V/G/Lo/S四级归因）",
  "✓ 错题不再只看不练（间隔重复策略）",
  "✓ 形近词有专门训练（adapt/adept/adopt等）",
  "✓ 练习材料可自定（输入任意材料生成题目）",
];
solved.forEach((t, i) => {
  addText(s10, t, {
    x: 0.5, y: 1.7 + i * 0.35, w: 4.2, h: 0.3,
    fontSize: 12, color: C.light
  });
});

// What to improve
addText(s10, "待改进方向", {
  x: 5.3, y: 1.2, w: 4.2, h: 0.4,
  fontSize: 18, bold: true, color: C.orange
});
const improve = [
  "• Mock AI → 接入真实大语言模型 API",
  "• 预构建题库 → 动态 AI 生成新题",
  "• 仅阅读/翻译 → 增加听力题型",
  "• 本地存储 → 云端同步多设备",
  "• 独立使用 → 增加社交学习功能",
];
improve.forEach((t, i) => {
  addText(s10, t, {
    x: 5.3, y: 1.7 + i * 0.35, w: 4.2, h: 0.3,
    fontSize: 12, color: "BDC3C7"
  });
});

// Bottom conclusion
addShape(s10, "RECTANGLE", { x: 0, y: 4.5, w: 10, h: 0.04, fill: { color: C.blue } });
addText(s10, "作品基本回应了最初立下的真实需求：让每一次犯错都变成有效的学习事件", {
  x: 1, y: 4.7, w: 8, h: 0.5,
  fontSize: 15, bold: true, color: C.white, align: "center"
});

// =============== SLIDE 11: THANK YOU ===============
let s11 = pres.addSlide();
addBg(s11, C.dark);
addShape(s11, "OVAL", { x: 8.2, y: 0.5, w: 2.0, h: 2.0, fill: { color: C.blue, transparency: 85 } });
addShape(s11, "OVAL", { x: -0.5, y: 3.5, w: 1.5, h: 1.5, fill: { color: C.blue, transparency: 90 } });

addText(s11, "感谢观看", {
  x: 1, y: 1.5, w: 8, h: 1,
  fontSize: 48, bold: true, color: C.white, align: "center"
});
addText(s11, "错题生花——让每道错题开出花来", {
  x: 1, y: 2.6, w: 8, h: 0.5,
  fontSize: 18, color: C.blue, align: "center"
});

addShape(s11, "RECTANGLE", { x: 0, y: 4.5, w: 10, h: 0.04, fill: { color: C.blue } });
addText(s11, "24新闻1班  错题生花小组", {
  x: 1, y: 4.7, w: 8, h: 0.4,
  fontSize: 14, color: C.grey, align: "center"
});
addText(s11, "尚美旺 P241012275  |  苏国茜 P241012321  |  普姆次增 P241012317", {
  x: 1, y: 5.0, w: 8, h: 0.3,
  fontSize: 11, color: C.grey, align: "center"
});

// =============== SAVE ===============
const outPath = "c:/Users/尚美旺/WorkBuddy/20260629210221/cuotishenghua/output/期末汇报PPT_错题生花.pptx";
require("fs").mkdirSync("c:/Users/尚美旺/WorkBuddy/20260629210221/cuotishenghua/output", { recursive: true });
pres.writeFile({ fileName: outPath }).then(() => {
  console.log("PPT saved: " + outPath);
});

export const site = {
  name: "OFFSET",
  latin: "OFFSET",
  cn: "偏移",
  domain: "https://mingqingke.github.io",
  tagline: "把复杂收进去 把简单留给你",
  description: "一个人的独立产品工作室 做 Android 与 Web 上的软件 十七件 全部真机跑过",
  intro:
    "一个人写的十七件软件 系统 权限 对话 相机 档案 都有能装上的包 或者能直接打开的页面",
  heroLines: ["把复杂收进去", "把简单留给你"],
  heroNote: "系统 权限 对话 相机 档案 十七件里 七件已发布 八件在做 两件停在验证",
  since: "2026",
  contacts: {
    github: "https://github.com/Mingqingke",
    mail: "1908976218@qq.com",
    wechat: "M_qk1127",
    qq: "1908976218",
    douyin: "Ence11",
  },
};

/** 品牌名候选 当前用第一个 名字集中在 site.ts */
export const brandCandidates = [
  { latin: "OFFSET", cn: "偏移", idea: "位移 也是胶印套色轻微错位的那一下 动画本质上就是偏移", mark: "两个错开一格的方块" },
  { latin: "BASELINE", cn: "基线", idea: "排印里一切对齐的那条线", mark: "一条横线 一枚坐在线上的方块" },
  { latin: "KERN", cn: "字距", idea: "决定气质的那零点几毫米", mark: "两个字母被推开一道缝" },
  { latin: "VESPER", cn: "长庚", idea: "黄昏最亮的一颗星 收工前最后一眼", mark: "地平线上一枚亮点" },
  { latin: "HALFTONE", cn: "半调", idea: "用网点把连续变成离散 数字图像的起点", mark: "渐变的点阵" },
];

export const foundations = [
  {
    index: "01",
    title: "同一套界面语言",
    body: "大部分应用共用 MIUIx 0.9.4 与同一份主题适配代码 换一台设备打开 观感还是同一个作者写的",
    fact: "MIUIx 0.9.4 / Compose",
  },
  {
    index: "02",
    title: "权限是有层级的",
    body: "普通 API Shizuku Root 三种身份 按设备能力自动检测 自动降级 做不到的事不会假装做到",
    fact: "Shizuku / libsu",
  },
  {
    index: "03",
    title: "数据先留在本机",
    body: "对话 档案 录音 样本都在应用私有目录 用 Keystore 派生的密钥加密 更新与备份先过 SHA-256",
    fact: "AES-GCM / Keystore",
  },
];

export const philosophy = [
  {
    title: "功能先成立",
    body: "按下去没有后果的按钮 不该出现在界面上 所有能点的东西都有相应的实现",
  },
  {
    title: "状态要说清楚",
    body: "用哪一级降级 有没有真的克隆声音 恢复率怎么算 说不清的地方就写在界面上",
  },
  {
    title: "动效用于理解",
    body: "位移告诉人从哪里来 到哪里去 弹簧可以被打断 系统说减少动态 就真的不动",
  },
];

export const aboutParagraphs = [
  "写的东西大多来自自己的日常 手机里那些系统不给的功能 想说却没人听的话 想留下却会消失的记录",
  "所以产品都不大 但每一件都真的在自己手机上跑过 或者至少有一个能装上的包 没有上架商店的计划 也没有增长指标",
  "页面里的版本号 体积 日期 都从项目文件里读出来 没有截图的项目只做字体与色块 不拿概念图冒充界面",
];

/** 宣言区：逐词点亮的那一段 */
export const manifesto = [
  "软件可以安静",
  "不必每个界面都在喊",
  "我做的是系统不给的小功能",
  "和一些需要耐心的界面",
  "它们不追热点",
  "但都能装 能用 能留着",
];

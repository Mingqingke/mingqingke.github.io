export const site = {
  name: "NODAL",
  latin: "NODAL",
  cn: "",
  domain: "https://mingqingke.github.io",
  tagline: "独立的软件工作室 安卓与网页",
  description: "NODAL 是一个人的独立软件工作室 十七件安卓与网页作品 从系统工具到对话 相机 档案",
  intro:
    "一个人写的十七件软件 系统 权限 对话 相机 档案 每一件都有能装上的包 或者能直接打开的页面",
  heroLines: ["把复杂收进去", "把简单留给你"],
  heroNote: "十七件 Android 与 Web 软件 一个人做完",
  since: "2026",
  contacts: {
    github: "https://github.com/Mingqingke",
    mail: "1908976218@qq.com",
    wechat: "M_qk1127",
    qq: "1908976218",
    douyin: "Ence11",
  },
};

/** 品牌概念：节点与连接。标记是一条被节点打断的连线。 */
export const brand = {
  name: "NODAL",
  role: "独立软件工作室",
  scope: "ANDROID × WEB",
  idea: "节点 连接 结构与关系",
};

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

export const manifesto = [
  "软件可以安静",
  "不必每个界面都在喊",
  "我做的是系统不给的小功能",
  "和一些需要耐心的界面",
];

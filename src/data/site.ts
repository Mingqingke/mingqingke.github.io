export const site = {
  name: "青器",
  latin: "QINGQI",
  domain: "https://mingqingke.github.io",
  description: "青器是一个独立数字产品工作室：Android 系统工具、对话与 AI、系统层交互、网页实验。",
  tagline: "把想法做成能用的工具",
  heroLines: ["把想法做成", "能用的工具"],
  intro:
    "一个人写、一个人维护。做系统层的小工具，也做需要耐心的界面：安卓上的清理与权限、对话框里的人、相机取景框里的一层玻璃。",
  mail: "1908976218@qq.com",
  github: "https://github.com/Mingqingke",
  since: "2026",
};

/** 三件真实存在的事：不是宣言，是这些项目共同依赖的底座。 */
export const foundations = [
  {
    index: "01",
    title: "同一套界面语言",
    body: "大部分应用共用 MIUIx 0.9.4 与同一份主题适配代码。换一台设备打开，观感是同一个作者写的，而不是几个模板拼起来。",
    fact: "MIUIx 0.9.4 · Compose · 自定义主题",
  },
  {
    index: "02",
    title: "权限是有层级的",
    body: "普通 API、Shizuku、Root 三种身份，按设备能力自动检测、自动降级。能做的事写在界面上，做不到的事不会假装做到。",
    fact: "Shizuku · libsu · HiddenApiBypass",
  },
  {
    index: "03",
    title: "数据先留在本机",
    body: "对话、档案、录音、样本都在应用私有目录里，用 Keystore 派生的密钥加密；更新与备份要先过 SHA-256 校验。",
    fact: "AES-GCM · Keystore · SHA-256",
  },
];

export const philosophy = [
  {
    title: "功能先成立",
    body: "一个按钮如果按下去没有后果，它就不该出现在界面上。所有能点的东西都有相应的实现。",
  },
  {
    title: "把状态说清楚",
    body: "正在用哪一级降级、是否真的克隆了声音、恢复率是怎么算的 —— 说不清楚的地方，就写在界面上。",
  },
  {
    title: "动效服务于理解",
    body: "形变告诉你从哪里来、到哪里去；弹簧可以被打断；系统说减少动态效果，就真的不动。",
  },
];

export const aboutParagraphs = [
  "青器是一个人的工作室。写的东西大多来自自己的日常：手机里那些系统不给的功能、想说却没人听的话、想留下却会消失的记录。",
  "所以产品都不大，但每一件都真的在自己手机上跑过，或者至少有一个能装上的包。没有上架商店的计划，也没有增长指标。",
  "页面里出现的版本号、体积、日期，都从项目文件里读出来；没有截图的项目只做字体与色块处理，不拿概念图冒充界面。",
];

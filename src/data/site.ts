export const site = {
  name: "行间",
  latin: "INTERLINE",
  domain: "https://mingqingke.github.io",
  tagline: "把复杂收进去 把简单留给你",
  description: "行间是一个人的独立产品工作室 做 Android 与 Web 上的小工具",
  intro:
    "一个人写 一个人维护 系统工具 对话 相机 档案 都真的装在自己手机上跑过 版本和日期全部来自项目文件",
  heroLines: ["把复杂收进去", "把简单留给你"],
  heroNote:
    "十七件作品 七件已发布 八件在做 两件停在验证 每一件都能装 或者能直接打开",
  since: "2026",
  contacts: {
    github: "https://github.com/Mingqingke",
    mail: "1908976218@qq.com",
    wechat: "M_qk1127",
    qq: "1908976218",
    douyin: "Ence11",
  },
};

/** 三件真实存在的事：不是宣言，是这些项目共同依赖的底座 */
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
    body: "形变告诉人从哪里来 到哪里去 弹簧可以被打断 系统说减少动态 就真的不动",
  },
];

export const aboutParagraphs = [
  "写的东西大多来自自己的日常 手机里那些系统不给的功能 想说却没人听的话 想留下却会消失的记录",
  "所以产品都不大 但每一件都真的在自己手机上跑过 或者至少有一个能装上的包 没有上架商店的计划 也没有增长指标",
  "页面里的版本号 体积 日期 都从项目文件里读出来 没有截图的项目只做字体与色块 不拿概念图冒充界面",
];

/** 品牌名候选：先说清楚，再定下来 */
export const brandCandidates = [
  {
    name: "行间",
    latin: "INTERLINE",
    idea: "字与字之间那道空白 阅读真正发生的地方",
    mark: "两道细线夹一个方点",
  },
  {
    name: "页边",
    latin: "MARGIN",
    idea: "版面留出的余地 也是生活的余地",
    mark: "一条竖线 一枚落在页边的小方块",
  },
  {
    name: "石印",
    latin: "LITHO",
    idea: "石版印刷 精确复制 手工与工业之间",
    mark: "一块石板 一条压印线",
  },
  {
    name: "白昼",
    latin: "DAYLIGHT",
    idea: "所有东西都看得清楚的那个时段",
    mark: "一道地平线 一枚正圆",
  },
];

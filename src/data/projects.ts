/**
 * 单一产品数据源。
 * 每一条都来自工作区里真实存在的项目目录、README / CHANGELOG 与构建产物。
 * 版本号、体积、日期均由文件本身读出；没有的字段就留空，不补造。
 */

export type Status = "released" | "developing" | "experimental";

export type CategoryId = "system" | "ai" | "interaction" | "web";

export interface Category {
  id: CategoryId;
  name: string;
  note: string;
}

export const categories: Category[] = [
  { id: "system", name: "系统与工具", note: "权限、清理、档案、扫描" },
  { id: "ai", name: "AI 与对话", note: "人、声音、学习、引擎" },
  { id: "interaction", name: "交互与影像", note: "系统层交互与取景" },
  { id: "web", name: "网页与实验", note: "浏览器里跑的东西" },
];

export const statusLabel: Record<Status, string> = {
  released: "已发布",
  developing: "开发中",
  experimental: "实验",
};

export interface Release {
  version: string;
  date: string;
  artifact?: string;
  notes: string[];
}

export interface Shot {
  src: string;
  alt: string;
  wide?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  latin: string;
  tagline: string;
  category: CategoryId;
  status: Status;
  version?: string;
  platform: string;
  intro: string[];
  features: { title: string; body: string }[];
  tech: string[];
  facts: { label: string; value: string }[];
  links: { repo?: string; site?: string; download?: string; demo?: string };
  accent: string;
  accentSecondary?: string;
  icon?: string;
  shots?: Shot[];
  releases: Release[];
  related: string[];
  featured?: boolean;
  order: number;
}

export const projects: Project[] = [
  {
    slug: "friendsim",
    name: "FriendSim",
    latin: "FRIENDSIM",
    tagline: "写下一个人的样子，然后继续跟他说话",
    category: "ai",
    status: "released",
    version: "2.4.4",
    platform: "Android 8.0+",
    intro: [
      "FriendSim 是一款本机运行的对话应用。角色由你自己写：关系、现状、性格、口头禅、喜好、雷区、共同回忆，结构化注入提示词。填了雷区，它真的会在那句话上炸。",
      "没有 Key 也能开始。自备 Key 优先，其次免 Key 公共端点，最后本地预设，三级静默降级；断网时回复朴素一些，但仍然会回。",
      "聊天记录、照片与录音都留在本机，用 Keystore 派生的密钥加密，导出的备份也是加密包。删除就是真删除。",
    ],
    features: [
      { title: "结构化角色", body: "关系、现状、喜恶、雷区、共同记忆分字段填入，逐段注入，不靠一段自由文本糊在一起。" },
      { title: "会记得", body: "最近上下文加长期记忆，聊久了自动压缩成「回忆」；有好感度、关系阶段和当下心境。" },
      { title: "像真人在打字", body: "先「正在输入」，再逐字出现；延迟跟心情走，气泡的连续曲率与尾巴按消息分组变化。" },
      { title: "语音与图片", body: "按住说话，对方可以回语音；图片交给视觉模型识别后再回答。" },
      { title: "三级降级", body: "自备 Key → 公共端点 → 本地预设，全程静默，只在输入框上方留一行小字说明正在用哪一级。" },
      { title: "本地加密", body: "对话、角色、记忆、录音都在本机加密保存；整包加密备份，恢复前校验。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "MIUIx 0.9.4", "AES-GCM 本地加密", "视觉模型识图"],
    facts: [
      { label: "包名", value: "com.friendsim.app" },
      { label: "版本", value: "2.4.4" },
      { label: "安装包", value: "9.35 MB · 已签名" },
      { label: "最低系统", value: "Android 8.0（API 26）" },
      { label: "许可", value: "GPL-3.0" },
    ],
    links: {
      repo: "https://github.com/Mingqingke/FriendSim-Android",
      site: "https://mingqingke.github.io/FriendSim-Android/",
    },
    accent: "#0A84FF",
    accentSecondary: "#3FD0FF",
    icon: "friendsim.png",
    shots: [
      { src: "/media/shots/friendsim-hear.webp", alt: "FriendSim 引导页" },
      { src: "/media/shots/friendsim-hello.webp", alt: "FriendSim 首次对话界面" },
      { src: "/media/shots/friendsim-newfriend.webp", alt: "FriendSim 新建角色页", wide: true },
      { src: "/media/shots/friendsim-appearance.webp", alt: "FriendSim 外观与动效设置", wide: true },
    ],
    releases: [
      { version: "2.4.4", date: "2026-10-23", artifact: "release APK · 9.35 MB", notes: ["当前工作区内的发布产物"] },
      {
        version: "2.3.0",
        date: "2026-10-23",
        notes: [
          "新增高级材质与高级动画开关，关闭后与系统「减少动态效果」走同一条降级通路",
          "新增内容安全校验，本地规则在请求之前拦截",
          "连续三次命中后冻结对话并清除本机 Key",
        ],
      },
      {
        version: "2.2.0",
        date: "2026-10-23",
        notes: ["人设提示词新增情绪惯性、句子碎化与自有生活", "新增导入聊天记录并提炼说话风格"],
      },
    ],
    related: ["echovoice", "mingqingke", "memora"],
    featured: true,
    order: 1,
  },
  {
    slug: "memora",
    name: "MEMORA",
    latin: "MEMORA",
    tagline: "把还能看到的 QQ 空间，留在本机",
    category: "system",
    status: "released",
    version: "1.2.52",
    platform: "Android 8.0+",
    intro: [
      "登录自己的账号，把说说、评论、图片、视频、好友关系归档到本机。按年份翻，全文搜，离线看，随时导出。",
      "每条内容都记录来源、完整度与缺失字段。恢复率不靠估算，没有证据的地方就标出来。",
      "不收集密码，不绕过验证码，不上传任何数据；所有写入只发生在本机。",
    ],
    features: [
      { title: "官方页面登录", body: "走官方登录页或扫码，应用本身不接触密码。" },
      { title: "归档", body: "说说、历史互动、相册、好友，各自独立的游标，中断后可续。" },
      { title: "全文搜索", body: "正文、评论、昵称一起搜，离线可用。" },
      { title: "档案检查", body: "文件校验与缺失重下，缺失字段一并写进档案。" },
      { title: "导出", body: "ZIP 内含离线 HTML，可以重新导入回来。" },
      { title: "应用内更新", body: "下载后校验 SHA-256 才允许安装。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "MIUIx 0.9.4", "手写 SQLite DAO", "前台服务任务队列"],
    facts: [
      { label: "包名", value: "com.memora.app" },
      { label: "版本", value: "1.2.52" },
      { label: "安装包", value: "11.57 MB · 已签名" },
      { label: "最低系统", value: "Android 8.0（API 26）" },
    ],
    links: { repo: "https://github.com/Mingqingke/MEMORA" },
    accent: "#2F9F68",
    accentSecondary: "#9BE0B4",
    releases: [
      { version: "1.2.52", date: "2026-11-08", artifact: "release APK · 11.57 MB", notes: ["当前工作区内的发布产物"] },
    ],
    related: ["aven", "scope", "friendsim"],
    featured: true,
    order: 2,
  },
  {
    slug: "scope",
    name: "SCOPE",
    latin: "SCOPE",
    tagline: "普通、Shizuku、Root 三种身份，同一套系统操作",
    category: "system",
    status: "released",
    version: "1.2.2",
    platform: "Android 8.0+",
    intro: [
      "权限、AppOps、组件、场景，在三种身份下用同一套界面管理。身份按设备能力自动检测、自动降级。",
      "很多操作不需要跳系统设置：通知使用权、无障碍、电池白名单都能在应用内改。改完重新读取一次，失败就如实返回失败。",
      "设置分成五类、三级页面，路由是一张全应用唯一的表。",
    ],
    features: [
      { title: "三身份", body: "普通、Shizuku、Root，能力不同但路径一致。" },
      { title: "应用内授权", body: "AppOps、通知使用权、无障碍、电池优化，改完回读校验。" },
      { title: "场景", body: "把一组改动存成场景，需要时整组切换。" },
      { title: "多源更新", body: "jsDelivr 优先，raw 与镜像兜底，SHA-256 通过才安装。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "NavDisplay 路由", "Shizuku", "libsu"],
    facts: [
      { label: "包名", value: "com.scope.app" },
      { label: "版本", value: "1.2.2" },
      { label: "安装包", value: "8.55 MB · 已签名" },
      { label: "许可", value: "Apache-2.0" },
    ],
    links: { repo: "https://github.com/Mingqingke/SCOPE" },
    accent: "#3482FF",
    accentSecondary: "#7FD1FF",
    icon: "scope.png",
    releases: [
      { version: "1.2.2", date: "2026-10-31", artifact: "release APK · 8.55 MB", notes: ["当前工作区内的发布产物"] },
    ],
    related: ["qclear", "aurio", "sentinel"],
    featured: true,
    order: 3,
  },
  {
    slug: "aven",
    name: "Aven",
    latin: "AVEN",
    tagline: "记录每一次考试，理解每一次变化",
    category: "ai",
    status: "released",
    version: "1.1.2",
    platform: "Android 8.0+",
    intro: [
      "拍照或从相册导入成绩单，本地离线 OCR 识别，人工核对后入库；也可以手动录入。",
      "比较由本地引擎算：先看共同科目、满分和考试类型，满分不同就改用得分率，最后给出这一次比较的可信度。",
      "AI 只负责解释，不负责下结论。报告里已知事实、待验证推测、行动建议分开写；计划要你确认才写入。",
    ],
    features: [
      { title: "离线识别", body: "ML Kit 中文模型内置，整张成绩单在地识别，不上传。" },
      { title: "可信比较", body: "共同科目、满分、考试类型三项判断，满分不同改用得分率。" },
      { title: "个人最佳", body: "每科分别存最高原始分与最高得分率，拼出的组合明确标注不是一次真实成绩。" },
      { title: "趋势与目标", body: "每科独立折线、波动程度、目标差距；有题目级数据后可看知识点得分率。" },
      { title: "AI 分析", body: "DeepSeek 生成结构化报告，可以围绕这次成绩继续追问。" },
      { title: "学习计划", body: "目标、阶段、任务、复盘；AI 可以拆解任务，但必须你确认才落库。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "MIUIx 0.9.4", "Room", "ML Kit 中文 OCR", "DeepSeek"],
    facts: [
      { label: "包名", value: "com.aven.app" },
      { label: "版本", value: "1.1.2" },
      { label: "安装包", value: "23.7 MB" },
      { label: "最低系统", value: "Android 8.0（API 26）" },
    ],
    links: { repo: "https://github.com/Mingqingke/Aven" },
    accent: "#7FD9AE",
    accentSecondary: "#4C8DFF",
    icon: "aven",
    releases: [
      { version: "1.1.2", date: "2026-11-14", artifact: "APK · 23.7 MB", notes: ["当前工作区内的构建产物"] },
      { version: "1.1.0", date: "2026-11-13", notes: ["新增批量导入，每张图独立识别为一场考试", "批量核对页可逐场查看、改名、删场"] },
      { version: "1.0.9", date: "2026-11-13", notes: ["相册多选后按每张一场识别，识别完按日期排序并自动保存"] },
    ],
    related: ["memora", "serein", "friendsim"],
    featured: true,
    order: 4,
  },
  {
    slug: "serein",
    name: "Serein 知序",
    latin: "SEREIN",
    tagline: "一台可以自己组装的 AI 引擎",
    category: "ai",
    status: "developing",
    version: "1.1.0",
    platform: "Android 8.0+",
    intro: [
      "首页是一块 Bento 面板，每张卡都读真实状态：引擎在不在跑、现在用哪个基础模型、记忆总量与五层分布、工具里有多少需要确认。",
      "界面上把三件事分清楚：Serein Core 是自己的引擎层，基础模型是别人的模型，推理后端是一台 HTTP 服务。不把别人的模型说成自己的 AI。",
      "没有数据时不填假数：没有任务就写「还没有任务记录」，没连通就写「离线」。",
    ],
    features: [
      { title: "三层视图", body: "引擎、基础模型、推理后端分开显示，各自的版本与来源都写清楚。" },
      { title: "五层记忆", body: "记忆按层分布，柱状图直接读真实计数；最近更新、单条可删。" },
      { title: "知识与检索", body: "文档、切片、最近一次检索源，都在首页可见。" },
      { title: "工具有分级", body: "SAFE 与需确认两类，占比条读真实工具表。" },
      { title: "Agent 任务", body: "目标、步骤进度、轮次与时间；任务在跑时首页轨道图才动。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "MIUIx 0.9.4", "HTTP 推理后端", "本地向量检索"],
    facts: [
      { label: "包名", value: "com.serein.app" },
      { label: "应用版本", value: "1.1.0" },
      { label: "引擎版本", value: "Serein Core 0.1.0" },
    ],
    links: {},
    accent: "#4FD1C0",
    accentSecondary: "#8B7CFF",
    icon: "serein",
    releases: [
      {
        version: "1.1.0",
        date: "2026-10-30",
        notes: [
          "首页改为 Bento Grid，卡片带真实数据与按压缩放",
          "模型中心新增「谁是谁」三层卡：引擎 / 基础模型 / 推理后端",
          "底栏改为 首页 · 对话 · 探索 · 设置，模型与记忆降为二级页",
        ],
      },
    ],
    related: ["taskbridge", "aven", "echovoice"],
    featured: true,
    order: 5,
  },
  {
    slug: "arc",
    name: "ARC",
    latin: "ARC",
    tagline: "在状态栏之上再加一层",
    category: "interaction",
    status: "developing",
    version: "2.4.0",
    platform: "Android 10+",
    intro: [
      "一个悬浮在系统之上的动态交互层。充电、音乐、通知、录屏都在挖孔周围展开，从胶囊到卡片是同一个形状的连续插值。",
      "窗口尺寸固定，不在窗口层做尺寸动画；所有形变在 Compose 内完成。点击空白处收起，不拦截底层应用的触摸。",
      "启动页用原生实现，不依赖 Compose；上次崩溃的堆栈会写进文件，下次打开先给你看，而不是一闪而过。",
    ],
    features: [
      { title: "形状连续", body: "RoundedPolygon 的 Morph：胶囊、卡片、双气泡都是同一形状的插值。" },
      { title: "不拦底层", body: "不可聚焦、非触摸模态、监听外部触摸，只把外部点击当收起信号。" },
      { title: "真实事件", body: "电池、媒体会话、通知监听、录屏通知，事件来才出现。" },
      { title: "崩溃可查", body: "未捕获异常写入 arc_last_crash.txt，下次启动先显示可复制的堆栈。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "Miuix 0.9.4", "WindowManager 悬浮层", "graphics-shapes"],
    facts: [
      { label: "包名", value: "com.arc.app" },
      { label: "版本", value: "2.4.0（源码 2.5.0 开发中）" },
      { label: "安装包", value: "31.8 MB · debug" },
      { label: "最低系统", value: "Android 10（API 29）" },
    ],
    links: {},
    accent: "#57D08C",
    accentSecondary: "#E3B65A",
    icon: "arc",
    releases: [
      {
        version: "2.4.0",
        date: "2026-11-21",
        artifact: "debug APK · 31.8 MB",
        notes: [
          "修复悬浮层根 View 找不到 ViewTreeLifecycleOwner 导致的闪退",
          "移除 Shizuku，服务不再自动启动",
          "新增原生崩溃取证启动页",
        ],
      },
    ],
    related: ["lumen", "vela", "serein"],
    featured: true,
    order: 6,
  },
  {
    slug: "lumen",
    name: "Lumen",
    latin: "LUMEN",
    tagline: "把灵动岛从头重写一遍",
    category: "interaction",
    status: "developing",
    version: "1.0.0",
    platform: "Android 10+",
    intro: [
      "只有两种窗口尺寸：胶囊和卡片。其余全部交给 Compose，形变是同一形状的插值，弹簧目标随时可以被打断。",
      "光效只用径向与线性渐变，不依赖实时模糊；空闲时可以完全隐藏，只留挖孔两侧的时间与电量。",
      "尊重系统与设置里的「减少动态效果」。",
    ],
    features: [
      { title: "两态窗口", body: "Compact 与 Expanded 固定尺寸，只在切换时更新一次布局。" },
      { title: "可打断的弹簧", body: "新的目标从当前值继续，快滑更干脆。" },
      { title: "渐变光效", body: "锚点光晕、让位光、音乐呼吸光、快充脉冲，全部是渐变。" },
      { title: "多个活动排队", body: "最多两个活动并行，其余排队，超时自动收起。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "Miuix", "graphics-shapes", "MediaSessionManager"],
    facts: [
      { label: "包名", value: "com.lumen.app" },
      { label: "版本", value: "1.0.0" },
      { label: "安装包", value: "31.3 MB · debug" },
      { label: "最低系统", value: "Android 10（API 29）" },
    ],
    links: {},
    accent: "#E9ECF2",
    accentSecondary: "#7A828E",
    icon: "lumen",
    releases: [
      {
        version: "1.0.0",
        date: "2026-11-20",
        artifact: "debug APK · 31.3 MB",
        notes: ["四种活动：充电、音乐、通知预览、录屏计时", "Coordinator 的优先级、队列与超时共 6 个单元用例"],
      },
    ],
    related: ["arc", "vela", "qclear"],
    order: 7,
  },
  {
    slug: "vela",
    name: "Vela",
    latin: "VELA",
    tagline: "一台只用拇指操作的相机",
    category: "interaction",
    status: "developing",
    version: "1.2.0",
    platform: "Android 13+",
    intro: [
      "CameraX 实时取景，界面是一层液态玻璃：顶栏三四个控件，底部是快门、焦段与模式。长按底部栏变成 270° 变焦轮盘，上滑打开设置面板。",
      "变焦按对数映射，手指移动的距离对应焦距的比例，不是线性的倍率。",
      "取景时本机算构图：主体质心、地平线、人脸开合眼，给提示而不替你按快门。",
    ],
    features: [
      { title: "液态玻璃", body: "AGSL 运行时着色器做折射与色散，材质随取景内容变化。" },
      { title: "变焦轮盘", body: "270° 轮盘加对数映射，跨超广角与长焦时不跳变。" },
      { title: "本机构图", body: "亮度统计、直方图、主体质心、地平线拟合、人脸状态，全部在地计算。" },
      { title: "非破坏编辑", body: "长按对比原图，撤销重做，导出时才落盘。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "CameraX 1.6.2", "AGSL RuntimeShader", "ML Kit"],
    facts: [
      { label: "包名", value: "com.vela.camera" },
      { label: "版本", value: "1.2.0" },
      { label: "最低系统", value: "Android 13（API 33）" },
    ],
    links: {},
    accent: "#FF453A",
    accentSecondary: "#FFD60A",
    releases: [
      { version: "1.2.0", date: "2026-11-07", notes: ["主界面按 iOS 26 交互对齐", "15 套色彩风格与单次遍历调色管线"] },
    ],
    related: ["arc", "lumen", "qiansixi"],
    order: 8,
  },
  {
    slug: "echovoice",
    name: "回音 EchoVoice",
    latin: "ECHOVOICE",
    tagline: "用他的声音，继续说下去",
    category: "ai",
    status: "developing",
    version: "1.0.0",
    platform: "Android 8.0+",
    intro: [
      "导入一段 MP3，写清楚他怎么说话，之后每一句回复都会用他的声音念出来。",
      "三种引擎可选：本机语音服务（样本不出设备）、MiniMax、Fish Audio。都没配时退到系统朗读，并在界面上写明「不是克隆的声音」，不冒充成功。",
      "档案、聊天、样本与合成结果都在应用私有目录，Key 用 Keystore 加密。",
    ],
    features: [
      { title: "三种声音引擎", body: "本机服务、MiniMax、Fish Audio，各自的样本去向写得清楚。" },
      { title: "样本导入", body: "10 秒以上的单人语音，导入后选引擎克隆。" },
      { title: "倾斜大卡片", body: "首页卡片按离屏幕中心的距离旋转、缩放，落位。" },
      { title: "本地数据", body: "全部写入 files/echo/，Key 加密存放。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "MIUIx 0.9.4", "AndroidKeyStore", "语音克隆 API"],
    facts: [
      { label: "包名", value: "com.echovoice.app" },
      { label: "版本", value: "1.0.0" },
      { label: "安装包", value: "12.77 MB · debug" },
    ],
    links: {},
    accent: "#E9DFC9",
    accentSecondary: "#2E3B4E",
    icon: "echovoice",
    releases: [
      {
        version: "1.0.0",
        date: "2026-11-21",
        artifact: "debug APK · 12.77 MB",
        notes: ["首页倾斜大卡片与导入流程", "三种克隆路径与本机转写", "Key 走 Keystore 加密"],
      },
    ],
    related: ["friendsim", "serein", "mingqingke"],
    order: 9,
  },
  {
    slug: "qclear",
    name: "Qclear",
    latin: "QCLEAR",
    tagline: "按设备能力决定清理深度",
    category: "system",
    status: "developing",
    version: "1.9.0",
    platform: "Android 10+",
    intro: [
      "普通、Shizuku-ADB、Root 三档权限，按设备能力自动检测、自动降级；能走多深就走多深。",
      "七大工具模块加一个模块中心：模块可以自己建或导入，有触发条件，条件满足才参与扫描。",
      "规则库多源选址、可自托管、离线兜底；崩溃报告器、安全模式、一键自检与诊断导出都在设置里。",
    ],
    features: [
      { title: "三档权限", body: "普通 API 加无障碍、Shizuku 静默、Root 全盘，逐级降级。" },
      { title: "七大模块", body: "卸载残留、应用缓存、系统垃圾、重复文件、存储分析、应用管理、隐私清理。" },
      { title: "模块中心", body: "自建或导入模块，设置触发条件，识别到才刷入参与扫描。" },
      { title: "规则库", body: "多源取版本最高者，可填自己的更新源，内置库离线兜底。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "MIUIx 0.9.4", "Room", "Shizuku", "libsu"],
    facts: [
      { label: "包名", value: "com.qclear.app" },
      { label: "版本", value: "1.9.0" },
      { label: "最低系统", value: "Android 10（API 29）" },
    ],
    links: {},
    accent: "#3482FF",
    accentSecondary: "#27AE60",
    icon: "qclear",
    releases: [
      {
        version: "1.9.0",
        date: "2026-10-05",
        notes: [
          "接入 MIUIx 官方库 0.9.4，主题与方圆几何由官方组件驱动",
          "修复杀后台重开先闪引导页",
          "Root 首次安装进入授权页自动弹授权并提示重启生效",
        ],
      },
      { version: "1.8.0", date: "2026-10-05", notes: ["模块中心改为折叠分组：待刷入 / 已刷入", "底栏瘦身、顶栏标题下移"] },
    ],
    related: ["aurio", "scope", "sentinel"],
    order: 10,
  },
  {
    slug: "aurio",
    name: "Aurio",
    latin: "AURIO",
    tagline: "KernelSU 风格的清理工具，也能刷模块",
    category: "system",
    status: "developing",
    version: "2.1.0",
    platform: "Android 10+",
    intro: [
      "与 KernelSU manager 用同一套界面组件、同一套库、同样的页面组织方式：概览、清理、模块、设置。",
      "Root 状态不靠 API 猜：取 shell、执行 id -u、看真实输出，结果放进全局状态，授权成功后各页面立刻刷新。",
      "六个清理类别，删除前逐条过 SafetyGuard 白名单；模块可以刷入、停用、卸载，重启生效。",
    ],
    features: [
      { title: "真实 Root 判定", body: "区分已授权、未授权、无 Root 三种状态，并显示真实原因。" },
      { title: "清理与保护", body: "六类目标，受保护目录永不删除，根路径直接拒绝。" },
      { title: "模块刷写", body: "zip / tar.xz 解析 module.prop 后复制到 /data/adb/modules/<id>。" },
      { title: "同源界面", body: "MIUIx 0.9.4、libsu 6.0.0、hiddenapibypass，与 KernelSU manager 对齐。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "MIUIx 0.9.4", "libsu", "commons-compress + XZ"],
    facts: [
      { label: "包名", value: "com.aurio.app" },
      { label: "版本", value: "2.1.0" },
      { label: "安装包", value: "16.9 MB · debug" },
      { label: "单元测试", value: "10 个通过" },
    ],
    links: {},
    accent: "#FF9F0A",
    accentSecondary: "#FFD08A",
    icon: "aurio",
    releases: [
      {
        version: "2.1.0",
        date: "2026-11-14",
        artifact: "debug APK · 16.9 MB",
        notes: ["修复 Root 获取，改用 id -u 的真实输出", "模块页照 KernelSU 官方布局，新增刷入与卸载", "关于页与文案精简"],
      },
      { version: "2.0.0", date: "2026-11-13", notes: ["改为清理垃圾工具，设计跟随 KernelSU"] },
    ],
    related: ["qclear", "scope", "sentinel"],
    order: 11,
  },
  {
    slug: "sentinel",
    name: "Sentinel",
    latin: "SENTINEL",
    tagline: "装之前先看清楚",
    category: "system",
    status: "developing",
    version: "1.0.0",
    platform: "Android 8.0+",
    intro: [
      "对安装包、清单、DEX 与脚本做静态分析，结合信誉库给出判定，全部在本机完成。",
      "可以只扫一个文件，也可以排队扫整个已安装列表；装完还能继续看着它。",
      "判定分档，给出依据而不是一个笼统的分数。",
    ],
    features: [
      { title: "静态分析", body: "APK 结构、AXML 清单、DEX 字符串与脚本逐项过规则。" },
      { title: "信誉库", body: "已知样本的指纹与结论，本地比对。" },
      { title: "扫描队列", body: "批量排队、可中断，结果落库。" },
      { title: "安装后监控", body: "对已安装应用持续观察，变化时给出提示。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "AXML/DEX 解析", "本地数据库"],
    facts: [
      { label: "包名", value: "com.sentinel.app" },
      { label: "版本", value: "1.0.0" },
      { label: "安装包", value: "9.12 MB · debug" },
    ],
    links: {},
    accent: "#3BD08A",
    accentSecondary: "#8BE3B6",
    icon: "sentinel",
    releases: [
      {
        version: "1.0.0",
        date: "2026-11-21",
        artifact: "debug APK · 9.12 MB",
        notes: ["扫描流程、队列与监控首版", "对应的单页官网在项目内一并维护"],
      },
    ],
    related: ["scope", "qclear", "aurio"],
    order: 12,
  },
  {
    slug: "taskbridge",
    name: "任务桥 TaskBridge",
    latin: "TASKBRIDGE",
    tagline: "模型还是官方免费模型，执行放在本机",
    category: "ai",
    status: "experimental",
    version: "0.1.0-poc",
    platform: "Android 8.0+",
    intro: [
      "用官方深链把任务送进 DeepSeek，再把回答带回来，在本机执行工具。",
      "核实过官方客户端之后，结论是：往里送任务有官方通道，从里读回答没有。所以中间保留一次由你完成的复制或分享 —— 这是边界，不是没做完。",
      "不使用无障碍，不逆向私有接口，也不承诺无人值守的多轮执行。",
    ],
    features: [
      { title: "官方通道投递", body: "走 com.deepseek.chat 声明的深链与分享入口。" },
      { title: "本机工具", body: "工具表与执行都在本机，结果由你带回对话。" },
      { title: "边界写进界面", body: "半自动的位置、需要你做的动作，都在界面上标出来。" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "Android 深链", "本机工具执行层"],
    facts: [
      { label: "包名", value: "com.taskbridge.relay" },
      { label: "版本", value: "0.1.0-poc" },
      { label: "安装包", value: "11.43 MB · debug" },
    ],
    links: {},
    accent: "#25A465",
    accentSecondary: "#7ED9A8",
    icon: "taskbridge",
    releases: [
      {
        version: "0.1.0-poc",
        date: "2026-11-27",
        artifact: "debug APK · 11.43 MB",
        notes: ["P0 阶段的可行性验证产物", "官方客户端 2.10.0 的组件与字符串已核对并写入技术报告"],
      },
    ],
    related: ["serein", "friendsim", "mingqingke"],
    order: 13,
  },
  {
    slug: "ember",
    name: "EMBER",
    latin: "EMBER",
    tagline: "记得该给谁续火",
    category: "system",
    status: "experimental",
    version: "0.1.0",
    platform: "Android 8.0+",
    intro: [
      "好友与分组、定时提醒、话术模板、联系记录，四件事而已。",
      "读取不了抖音任何数据，也不自动发消息；「已续」只代表你亲手确认过这次联系。",
      "数据是本地一个 JSON 单文件，原子写入，可导出可恢复。",
    ],
    features: [
      { title: "提醒", body: "每日或指定星期，AlarmManager 精确闹钟，开机自动恢复。" },
      { title: "话术模板", body: "{{name}} {{note}} {{day}} 变量替换，缺变量会标出来。" },
      { title: "记录", body: "续火确认与复制话术都落事件，可按好友筛选、单条删除。" },
      { title: "安静时段", body: "避开不该响的时间。" },
    ],
    tech: ["Kotlin", "Android Views", "AlarmManager", "JSON 单文件持久化"],
    facts: [
      { label: "包名", value: "com.ember.spark" },
      { label: "版本", value: "0.1.0" },
      { label: "许可", value: "GPL-3.0" },
    ],
    links: {},
    accent: "#D9822B",
    accentSecondary: "#F3F1EA",
    releases: [{ version: "0.1.0", date: "2026-10-24", notes: ["首版：好友、提醒、模板、记录、导出", "5 个单元测试"] }],
    related: ["memora", "friendsim", "mingqingke"],
    order: 14,
  },
  {
    slug: "event-horizon",
    name: "事件视界",
    latin: "EVENT HORIZON",
    tagline: "在浏览器里逐像素积分史瓦西时空的光线",
    category: "web",
    status: "released",
    version: "1.0",
    platform: "支持 WebGL2 的浏览器",
    intro: [
      "光线不是贴图。每一帧都在着色器里对史瓦西时空的零测地线做积分，光线真的被弯曲。",
      "引力透镜、光子环、吸积盘的二次像、相对论多普勒集束与引力红移，都在这套积分里自然出现。",
      "零依赖、无外链、可离线，双击 index.html 就能跑；也能打成单个约 64 KB 的 HTML 发给别人。",
    ],
    features: [
      { title: "实时积分", body: "每个像素按零测地线步进，步长策略与参考渲染器一致。" },
      { title: "透镜与二次像", body: "吸积盘背面通过弯曲再次成像，形成光环。" },
      { title: "多普勒与红移", body: "盘面转速带来的集束与色偏按真实公式计算。" },
      { title: "自适应分辨率", body: "显卡跟不上时自动降采样，先保帧率。" },
    ],
    tech: ["WebGL2", "GLSL 片元着色器", "零依赖", "单文件构建"],
    facts: [
      { label: "形态", value: "静态网页 / 单文件" },
      { label: "运行要求", value: "WebGL2，建议硬件加速" },
      { label: "依赖", value: "无" },
    ],
    links: { demo: "/media/demo/event-horizon.html" },
    accent: "#E8A33D",
    accentSecondary: "#8A5B2B",
    shots: [{ src: "/media/shots/blackhole.webp", alt: "离线参考渲染器输出的黑洞与吸积盘", wide: true }],
    releases: [{ version: "1.0", date: "2026-10-30", notes: ["着色器、参考渲染器与单文件构建", "触屏与鼠标两套操作"] }],
    related: ["qiansixi", "vela"],
    order: 15,
  },
  {
    slug: "qiansixi",
    name: "牵丝戏",
    latin: "QIAN SI XI",
    tagline: "用代码提线的木偶戏",
    category: "web",
    status: "released",
    version: "1.0",
    platform: "Remotion / 网页渲染",
    intro: [
      "《牵丝戏》的音乐视觉短片：提线木偶、机房、雪，全部由程序化 SVG 生成，没有一帧是手绘素材。",
      "每个镜头是一个函数，给定帧号就能重算同一张画面；同一个版本每次渲染出的画面完全一致。",
      "分章节编排，镜头之间靠遮罩与位移接续，节奏跟着音乐走。",
    ],
    features: [
      { title: "程序化 SVG", body: "木偶、线、场景都由参数生成，改一个数字改一整段画面。" },
      { title: "确定性渲染", body: "同输入同帧号，输出恒定；便于抽帧核对。" },
      { title: "章节叙事", body: "按乐句切章，转场写在时间轴上。" },
    ],
    tech: ["Remotion", "React", "程序化 SVG", "TypeScript"],
    facts: [
      { label: "形态", value: "视频 / 可重新渲染的工程" },
      { label: "时长", value: "约 3 分 30 秒" },
      { label: "仓库", value: "QianSiXi-MV" },
    ],
    links: { repo: "https://github.com/Mingqingke/QianSiXi-MV" },
    accent: "#B4473C",
    accentSecondary: "#E7C9A0",
    shots: [
      { src: "/media/shots/qiansixi-10s.webp", alt: "《牵丝戏》渲染画面 10 秒处", wide: true },
      { src: "/media/shots/qiansixi-210s.webp", alt: "《牵丝戏》渲染画面 210 秒处", wide: true },
    ],
    releases: [{ version: "1.0", date: "2026-10-23", notes: ["完整 MV 渲染输出", "抽帧自检与离线渲染工具"] }],
    related: ["event-horizon", "vela"],
    order: 16,
  },
  {
    slug: "mingqingke",
    name: "明青柯 网页版",
    latin: "MINGQINGKE",
    tagline: "一个单文件的聊天页",
    category: "ai",
    status: "released",
    version: "1.0",
    platform: "任意现代浏览器",
    intro: [
      "白色纸感、手机优先的聊天页，只有一个 HTML 文件，双击就能打开。",
      "人设、模型、记忆与生图逻辑都在 src/lib.js，改完执行 node build.mjs，产物还是一个文件。",
      "多会话、每个人单独记；长按消息可以引用、复制、撤回、删除；还有按住说话与语音条。",
    ],
    features: [
      { title: "单文件交付", body: "构建产物是一个 HTML，丢到任意静态托管就能用。" },
      { title: "多会话与记忆", body: "一个对话一个人，各自独立的上下文与记忆。" },
      { title: "语音", body: "按住录音，边说边转文字，发出去是语音条。" },
      { title: "克制的设置", body: "深色模式、字号三档、减少动效；尊重系统偏好。" },
    ],
    tech: ["React 18", "esbuild", "单文件构建", "DeepSeek", "Cloudflare Worker 代理"],
    facts: [
      { label: "形态", value: "单文件网页" },
      { label: "构建", value: "node build.mjs" },
      { label: "依赖", value: "无运行时依赖" },
    ],
    links: {},
    accent: "#D8D2C4",
    accentSecondary: "#8C8578",
    shots: [
      { src: "/media/shots/mingqingke-chat.webp", alt: "明青柯网页版对话界面" },
      { src: "/media/shots/mingqingke-settings.webp", alt: "明青柯网页版设置页" },
      { src: "/media/shots/mingqingke-sheet.webp", alt: "明青柯网页版底部面板" },
      { src: "/media/shots/mingqingke-empty.webp", alt: "明青柯网页版空会话" },
    ],
    releases: [{ version: "1.0", date: "2026-10-24", notes: ["多会话、语音条、导出与表情面板", "深色模式与减少动效"] }],
    related: ["friendsim", "echovoice", "taskbridge"],
    order: 17,
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const featured = projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);

export const byCategory = (id: CategoryId) => projects.filter((p) => p.category === id).sort((a, b) => a.order - b.order);

export interface UpdateItem {
  date: string;
  version: string;
  project: string;
  slug: string;
  accent: string;
  notes: string[];
  artifact?: string;
}

export const updates: UpdateItem[] = projects
  .flatMap((p) =>
    p.releases.map((r) => ({
      date: r.date,
      version: r.version,
      project: p.name,
      slug: p.slug,
      accent: p.accent,
      notes: r.notes,
      artifact: r.artifact,
    })),
  )
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

export const counts = {
  total: projects.length,
  released: projects.filter((p) => p.status === "released").length,
  developing: projects.filter((p) => p.status === "developing").length,
  experimental: projects.filter((p) => p.status === "experimental").length,
};

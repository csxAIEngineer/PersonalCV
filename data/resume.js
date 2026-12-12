/* ============================================================
 * 简历数据 —— 只改这个文件就能更新简历 / 个人信息
 * 改完保存，刷新网页即可生效。
 * 注：按需求，网页经历/项目仅展示 2025 年至今；完整简历见 PDF 下载。
 * ============================================================ */
window.RESUME = {
  /* ---------- 基本信息 ---------- */
  name: "CSX",          // 公开署名（别名，不暴露真实姓名）
  nameZh: "",
  title: "AI 视频生成师",
  roles: [
    "AI Video Artist",
    "AI Agent Researcher",
    "Generative Filmmaker",
    "Full-stack Engineer"
  ],
  location: "广州 · 中国",
  email: "csx_ai_engineer@163.com",
  phone: "",   // 公开站点不暴露个人电话；如需可填
  bio: "AI 视频生成师 / AI Agent 研究者。一边做个人 AI 短片创作，一边搭建多智能体视频生成系统：把视频创作拆解为可自动写稿、审查、修复的 Agent 流水线，聊天进、成片出。研究长视频生成的叙事一致性（StoryAgent，拟投 CVPR）。兼具全栈工程与区块链架构背景，能把创意落地为可交付的产品。",
  bioShort: "把想象力渲染成现实。",

  /* ---------- 首页数字（自动滚动计数） ---------- */
  stats: [
    { num: 366, suffix: "+", label: "系统生成项目" },
    { num: 28,  suffix: "部", label: "端到端成片" },
    { num: 3,   suffix: "支", label: "个人 AI 短片" },
    { num: 1,   suffix: "篇", label: "拟投 CVPR 论文" }
  ],

  /* ---------- 技能条（level: 0-100） ---------- */
  skills: [
    { name: "多智能体视频生成流水线",        level: 95 },
    { name: "文生视频 / 图生视频 Prompt",     level: 90 },
    { name: "长视频叙事一致性研究",          level: 85 },
    { name: "全栈工程 / 前后端交付",          level: 90 },
    { name: "智能合约 / 区块链架构",          level: 88 }
  ],

  /* ---------- 工具跑马灯 + 标签 ---------- */
  tools: [
    "GPT", "MiniMax", "即梦 Image", "Multi-Agent",
    "Python", "C++", "Solidity", "Full-stack"
  ],

  /* ---------- 经历时间线（仅 2025 年至今，新的放最上面） ---------- */
  experience: [
    {
      period: "2026.09 — 至今",
      role: "AI 视频生成师（兼职）",
      org: "独立创作",
      points: [
        "个人 AI 短片：《雨夜对决》《绿肥红瘦 · 半生漱玉》《漆园奇闻 · 北冥有鱼》",
        "自主设计搭建本作品集站点（纯静态 · 数据驱动）"
      ]
    },
    {
      period: "2026.09 — 至今",
      role: "CTO · 技术负责人",
      org: "ReyvAI · 佛山",
      points: [
        "多智能体编排 AI 短剧生成系统：自动写稿 / 审查 / 修复的 Agent 流水线，聊天进、成片出",
        "端到端真实产出 366 个项目、28 部成片，非 demo 级原型",
        "三层架构零交叉 import；阶段 Agent 流水线 + 4 工人并发出片（单镜 4–15s / 768P），幂等防重、重启续跑、失败有界自愈"
      ]
    },
    {
      period: "2025.02 — 至今",
      role: "自由职业 · AI Research",
      org: "AI Agent 自学与研究 · 佛山",
      points: [
        "论文《StoryAgent: Decomposing Story Consistency into Narrative-State Constraints for Black-Box Video Generation》，聚焦长视频叙事一致性，拟投 CVPR",
        "基于 GPT / Image / MiniMax 独立搭建短视频生成平台，完成模型调用 → 流程编排 → 前端交付全链路"
      ]
    }
  ],

  /* ---------- 教育 / 认证 ---------- */
  education: [
    { period: "2018 — 2022", school: "华南师范大学", detail: "软件工程 · 硕士（计算机学院）" },
    { period: "2019 — 2020", school: "香港中文大学", detail: "Research Assistant · SEEM" },
    { period: "2013 — 2017", school: "广东技术师范大学", detail: "软件工程 · 本科" }
  ],

  /* ---------- 奖项 / 高光 ---------- */
  awards: [
    { year: "省级", text: "广东省 ACM 程序设计竞赛 · 二等奖" },
    { year: "全国", text: "全国天梯团体赛 · 铜牌" },
    { year: "全国", text: "全国大学生数学建模比赛 · 二等奖" },
    { year: "全国", text: "全国软件精英挑战赛粤港澳赛区 · 二等奖" }
  ],

  /* ---------- 社交链接 ---------- */
  socials: [],   // GitHub 用户名含真实姓名拼音，暂不公开；如需可换不含姓名的链接

  /* ---------- 文件路径 ---------- */
  showreel: "https://aivdieo.oss-cn-beijing.aliyuncs.com/videos/yuye-duijue.mp4?OSSAccessKeyId=LTAI5t9PC1n6HRVsyX6yfyyN&Expires=2112415996&Signature=8weS65Rs8SQSoQD7VA0Yx5fiGpI%3D",  // 首页开场画框（OSS 预签名）
  resumePdf: ""           // 原件含真实姓名+私人电话，不公开下载；留空隐藏按钮。如需公开可换脱敏版 PDF
};
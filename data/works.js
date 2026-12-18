/* ============================================================
 * 作品集数据 —— 更新最频繁的文件
 *
 * ➕ 添加新作品：复制下面任意一个 { ... } 块，改字段，保存即可。
 *    最新作品放数组最前面（页面按顺序展示）。
 *
 * 字段说明：
 *   title      作品名（中文）
 *   titleEn    英文/拼音小字（可留空 ""）
 *   category   分类，必须与下方 CATEGORIES 里的一项一致
 *   year       年份，如 "2026"
 *   client     客户 / 个人创作
 *   duration   时长，如 "01:24"
 *   tags       用到的模型/工具标签（可留空数组 []）
 *   description 一句话介绍（弹窗里展示）
 *   video      本地视频路径；没有就留 ""
 *   poster     封面图路径；没有就留 ""（自动生成柔和占位海报）
 *   link       外部观看链接（B站/YouTube/新片场），没有留 ""
 *   featured   true = 横向大卡片
 *
 * 视频建议：mp4 (H.264)，另存一张同名 jpg 封面加载更快。
 * 新增分类时，记得把分类名加进 CATEGORIES。
 * ============================================================ */

/* 视频基址：留空 "" = 用仓库内相对路径（本地预览）；
 * 部署时填阿里 OSS 域名，如 "https://<bucket>.oss-cn-<region>.aliyuncs.com"，
 * 视频对象放在该 bucket 的 videos/ 目录下（videos/xxx.mp4）。封面仍走仓库。 */
window.VIDEO_BASE = "";

window.WORK_CATEGORIES = ["全部", "AI 短片"];

window.WORKS = [
  {
    title: "瓷器",
    titleEn: "CI QI",
    category: "AI 短片",
    year: "2026",
    client: "个人创作",
    duration: "03:00",
    tags: [],
    description: "国风动画短片：老匠人掌心捧起的白瓷杯里，住着一位小小的瓷灵。窑火、釉彩与匠心之间，一段关于器物有灵的温柔想象。",
    video: "https://aivdieo.oss-cn-beijing.aliyuncs.com/videos/ciqi.mp4?OSSAccessKeyId=LTAI5t9PC1n6HRVsyX6yfyyN&Expires=2112922000&Signature=qSnEK84%2BDZ%2B60eQmv9eMceLi5YM%3D",
    poster: "assets/posters/ciqi.jpg",
    link: "",
    featured: true
  },
  {
    title: "雨夜对决",
    titleEn: "YU YE DUI JUE",
    category: "AI 短片",
    year: "2026",
    client: "个人创作",
    duration: "00:45",
    tags: [],
    description: "雨夜古寺，刀光出鞘：绿衣剑客独对围堵的武侠动作短片。AI 生成雨夜氛围与动作编排，冷雨、暖烛与兵刃相交的瞬间交织。",
    video: "https://aivdieo.oss-cn-beijing.aliyuncs.com/videos/yuye-duijue.mp4?OSSAccessKeyId=LTAI5t9PC1n6HRVsyX6yfyyN&Expires=2112415996&Signature=8weS65Rs8SQSoQD7VA0Yx5fiGpI%3D",
    poster: "assets/posters/yuye-duijue.jpg",
    link: "",
    featured: false
  },
  {
    title: "绿肥红瘦 · 半生漱玉",
    titleEn: "BAN SHENG SHU YU",
    category: "AI 短片",
    year: "2026",
    client: "个人创作",
    duration: "01:00",
    tags: [],
    description: "以李清照的词与生平为线索的 AI 影像短片：窗外雨疏风骤、白花凋落，灯下是半生漱玉心事。从少女到暮年，一帧一帧重写「绿肥红瘦」。",
    video: "https://aivdieo.oss-cn-beijing.aliyuncs.com/videos/bansheng-shuyu.mp4?OSSAccessKeyId=LTAI5t9PC1n6HRVsyX6yfyyN&Expires=2112415996&Signature=zWwtBh0BEi5pXDozfdkZsQqPHFc%3D",
    poster: "assets/posters/bansheng-shuyu.jpg",
    link: "",
    featured: false
  },
  {
    title: "漆园奇闻 · 北冥有鱼",
    titleEn: "BEI MING YOU YU",
    category: "AI 短片",
    year: "2026",
    client: "个人创作",
    duration: "03:00",
    tags: [],
    description: "《漆园奇闻》系列第一集，取材《庄子·逍遥游》「北冥有鱼」。水墨笔意生成的东方奇幻开篇：枯树、赤霞、行旅之人，与漆园的那场相遇。",
    video: "https://aivdieo.oss-cn-beijing.aliyuncs.com/videos/beiming-youyu.mp4?OSSAccessKeyId=LTAI5t9PC1n6HRVsyX6yfyyN&Expires=2112415996&Signature=0GUyioMkis6RAkJlA9n0XCttsD4%3D",
    poster: "assets/posters/beiming-youyu.jpg",
    link: "",
    featured: false
  }
];
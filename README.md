# 🎬 AI 视频生成师 · 个人作品集 & 简历

一个**纯静态、零依赖、零构建**的个人网站。干净留白的浅色编辑风，专为「作品集频繁更新」设计。

- ✅ 更新内容**只改数据文件**，不碰页面代码
- ✅ 双击 `index.html` 即可本地打开；也可一键部署到 GitHub Pages
- ✅ 响应式：手机 / 平板 / 桌面自适应
- ✅ 视频悬停自动预览、分类筛选、弹窗播放、首页 Showreel 画框、克制的滚动动效

---

## 📁 目录结构

```
PersonalCV/
├── index.html          页面骨架（一般不用改）
├── serve.js            本地预览服务器（支持 Range，node serve.js）
├── css/style.css       全部视觉样式（改配色/字体在这里）
├── js/
│   ├── fx.js           轻量交互：滚动显现/导航/进度/移动菜单（不用改）
│   └── main.js         数据渲染与交互逻辑（不用改）
├── data/
│   ├── resume.js       ★ 简历 & 个人信息（改这里）
│   └── works.js        ★ 作品集（更新最频繁，改这里）
└── assets/
    ├── videos/         放视频 mp4（含首页 showreel.mp4）
    ├── posters/        放封面图 jpg
    └── resume.pdf      放简历 PDF（放入后「下载」按钮自动出现）
```

---

## 🚀 三分钟上手

### 1) 改成你的信息
打开 [`data/resume.js`](data/resume.js)，把名字、邮箱、简介、经历、技能、社交链接换成你自己的。字段都有中文注释。

### 2) 添加 / 更新作品（最常用）
打开 [`data/works.js`](data/works.js)，**复制一个 `{ ... }` 块**改成新作品，放在数组**最前面**（最新优先展示）：

```js
{
  title: "作品中文名",
  titleEn: "ENGLISH NAME",        // 卡片大字，可留空 ""
  category: "AI 短片",            // 必须是 CATEGORIES 里的一项
  year: "2026",
  client: "个人创作",
  duration: "01:24",
  tags: ["Kling", "Runway"],
  description: "一句话介绍……",
  video: "assets/videos/xxx.mp4", // 没有就留 ""
  poster: "assets/posters/xxx.jpg",// 没有就留 ""（自动生成柔和占位海报）
  link: "",                       // B站/YouTube 外链，没有留 ""
  featured: true                  // true = 首页横向大卡片
}
```

> **没有视频/封面也没关系**：留空 `""` 时，卡片会自动生成一张带编号的柔和浅色占位海报，干净耐看。等有素材了再补路径即可。

### 3) 放素材
- 视频丢进 `assets/videos/`，封面丢进 `assets/posters/`
- 首页开场画框：在 `data/resume.js` 的 `showreel` 填任意视频路径（当前指向最新作品）；留空 `""` 则显示干净占位
- 简历 PDF 命名为 `assets/resume.pdf`（放入后下载按钮自动显示）

**视频建议**：mp4（H.264 编码）、单个 ≤ 20MB、另存一张同名 jpg 封面，加载更快。

---

## 👀 本地预览

**方式 A（最简单）**：直接双击 `index.html`。

**方式 B（推荐，视频可正常播放/拖动）**：用自带的 Range 服务器——

```bash
node serve.js
# 浏览器打开 http://127.0.0.1:8377
```

> ⚠️ 不要用 `python3 -m http.server` 预览视频：它不支持 Range 请求，Chrome 可能播放不了或无法拖动。`serve.js` 支持 Range，视频体验完整。部署到 GitHub Pages 后天然支持 Range，无需 serve.js。

---

## 🌐 部署架构（已上线 · 不租服务器）

- **静态页**：GitHub Pages（免费），仓库 `csxAIEngineer/PersonalCV`，分支 `main` 根目录。
  线上地址：**https://csxaiengineer.github.io/PersonalCV/**
- **视频**：阿里 OSS（bucket `aivdieo` · 北京），对象**私有**，通过 **10 年预签名 GET URL** 公开播放（bucket 不开公开 ACL）。预签名只授予读权限，不泄露 AK/SK。
- **封面**：随仓库（`assets/posters/`）。
- **凭证/大文件**：`.env`（AK/SK）与 `*.mp4` 已 gitignore，**不进 git / 不上 Pages**。

> 更新流程：改 `data/*.js` → `git push` → Pages 自动更新。
> 新增视频：上传 OSS `videos/xxx.mp4`（私有）→ 生成预签名 URL 填进 `data/works.js` 的 `video` → push。
> 预签名 10 年后到期需重签；重传同 key 不影响已签 URL。

### 隐私约定
- 公开署名为别名 **CSX**，不含真实姓名；个人电话不公开。
- commit 作者用 `CSX <…@users.noreply.github.com>`，真实姓名/私人邮箱不进 git 历史。
- 若要把仓库改回 **private**：GitHub Pages 免费版不支持 private 仓库，需改用 Cloudflare Pages / Netlify / Vercel（免费、拉取 private 仓库）托管静态页。

---

## 🎨 想换个配色 / 字体？

打开 [`css/style.css`](css/style.css) 顶部的 `:root`：

```css
--bg: #f6f6f3;        /* 暖纸白背景 */
--surface: #ffffff;   /* 卡片白 */
--ink: #16161a;       /* 近黑正文/主按钮 */
--accent: #2f54eb;    /* 克制的蓝，仅用于交互高亮 */
--line: #e7e7e2;      /* 发丝分隔线 */
```

改这几个变量，全站底色、卡片、按钮、高亮会一起变。想要更极简，把 `--accent` 也设成 `#16161a` 即纯黑白。字体在 `index.html` 的 Google Fonts 链接里换。

---

## ❓ 常见问题

- **视频不播放 / 不能拖动？** 本地请用 `node serve.js`（支持 Range）；`python3 -m http.server` 不支持 Range 会导致播放失败。线上 GitHub Pages 无此问题。另确认是 mp4(H.264)、路径大小写一致。
- **下载简历按钮没出现？** 需要把 `assets/resume.pdf` 放进去（本地服务器模式下会自动探测）。
- **首页画框是占位不是视频？** 正常——没放 `showreel.mp4` 时显示干净的 SHOWREEL 占位，放入后自动变成可播放视频。
- **改了没生效？** 强制刷新浏览器（Cmd/Ctrl + Shift + R）清缓存。

---

<sub>Designed & generated with AI ✦ 纯静态 · 无追踪 · 无后端</sub>
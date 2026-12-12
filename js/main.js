/* ============================================================
 * main.js — 数据渲染与交互（一般不需要改这里）
 * 更新内容请改 data/resume.js 和 data/works.js
 * ============================================================ */
(function () {
  "use strict";
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const R = window.RESUME || {};
  const WORKS = window.WORKS || [];
  const CATS = window.WORK_CATEGORIES || ["全部"];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // 视频基址解析：绝对 URL 直接用；否则若配置了 VIDEO_BASE（OSS），把 assets/videos/x 映射到 <base>/videos/x
  const VIDEO_BASE = (window.VIDEO_BASE || "").replace(/\/$/, "");
  const mediaURL = (p) => {
    if (!p) return "";
    if (/^https?:\/\//.test(p)) return p;
    if (VIDEO_BASE) return VIDEO_BASE + "/" + p.replace(/^assets\//, "");
    return p;
  };

  /* ================= 基本信息 ================= */
  document.title = (R.name || "Portfolio") + " — " + (R.title || "AI 视频生成师") + " · 作品集";
  $("#heroLocation").textContent = R.location || "";
  const yearNow = new Date().getFullYear();
  const phYear = $("#phYear"); if (phYear) phYear.textContent = yearNow;
  $("#footerName").textContent = "© " + new Date().getFullYear() + " " + (R.name || "");
  const mailBtn = $("#contactMail");
  if (R.email) {
    mailBtn.href = "mailto:" + R.email;
    $("#contactMailText").textContent = R.email;
    mailBtn.hidden = false;
  } else {
    mailBtn.hidden = true;
  }

  /* ---------- 工具跑马灯（内容复制两份实现无缝循环） ---------- */
  const tools = R.tools || [];
  $("#marqueeTrack").innerHTML = tools.concat(tools).map((t) => "<span>" + esc(t) + "</span>").join("");

  /* ---------- 首页 Showreel 画框（有视频才显示，否则干净占位） ---------- */
  const sv = $("#showreelVideo"), sph = $("#showreelPh");
  if (R.showreel && sv) {
    sv.src = R.showreel;
    sv.preload = "auto";
    // 若 showreel 就是某支作品，用它的封面做播放前静帧
    const match = WORKS.find((w) => w.video === R.showreel);
    if (match && match.poster) sv.poster = match.poster;
    const reveal = () => { sv.classList.add("on"); if (sph) sph.classList.add("hide"); };
    sv.addEventListener("loadeddata", reveal);
    sv.addEventListener("canplay", reveal);
    sv.addEventListener("error", () => { sv.classList.remove("on"); if (sph) sph.classList.remove("hide"); });
    // 占位层可点击 / 可键盘触发：点击即播放
    if (sph) {
      sph.setAttribute("role", "button");
      sph.setAttribute("tabindex", "0");
      sph.setAttribute("aria-label", "播放最新作品");
      const start = () => { reveal(); sv.play().catch(() => {}); };
      sph.addEventListener("click", start);
      sph.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); start(); }
      });
    }
  } else if (sv) { sv.remove(); }

  /* ================= 作品集 ================= */
  const grid = $("#worksGrid");
  $("#worksCount").textContent = String(WORKS.length).padStart(2, "0") + " PROJECTS";

  // 无封面时按标题哈希生成柔和浅色占位（干净风格）
  const PALETTES = [
    ["#eef1ff", "#e2e8ff", "#c3cdf0"],
    ["#fdeef6", "#fbe4ef", "#eec3d8"],
    ["#e9faf2", "#dcf5e8", "#bfe6d2"],
    ["#fff5e9", "#ffedd8", "#f0d6b3"],
    ["#f2edff", "#e9e2fe", "#d2c6f0"],
    ["#e9f7fb", "#dcf1f8", "#bfe2ee"]
  ];
  function hash(str) { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h); }
  function genPoster(w, idx) {
    const pal = PALETTES[hash(w.title + w.year) % PALETTES.length];
    return '<div class="gen-poster" style="--gp-c1:' + pal[0] + ";--gp-c2:" + pal[1] + ";--gp-c3:" + pal[2] + '">' +
      '<div class="gp-num">' + String(idx + 1).padStart(2, "0") + "</div>" +
      '<div class="gp-tag">' + esc(w.category) + " · " + esc(w.year) + "</div></div>";
  }

  grid.innerHTML = WORKS.map((w, i) => {
    const media = w.poster
      ? '<img src="' + esc(w.poster) + '" alt="' + esc(w.title) + '" loading="lazy" onerror="this.outerHTML=window.__genPoster(' + i + ')" />'
      : genPoster(w, i);
    return (
      '<article class="work-card reveal' + (w.featured ? " featured" : "") + '" data-idx="' + i + '" data-cat="' + esc(w.category) + '" tabindex="0" role="button" aria-label="查看作品：' + esc(w.title) + '">' +
        '<div class="work-media">' + media + '<div class="work-play">▶</div></div>' +
        '<div class="work-info">' +
          '<div class="work-top"><h3 class="work-title">' + esc(w.title) + '</h3><span class="work-cat">' + esc(w.category) + "</span></div>" +
          (w.titleEn ? '<div class="work-en">' + esc(w.titleEn) + "</div>" : "") +
          '<div class="work-meta"><span>' + esc(w.year) + '</span><span class="wm-dot">·</span><span>' + esc(w.client) + "</span>" +
            (w.duration ? '<span class="wm-dot">·</span><span>' + esc(w.duration) + "</span>" : "") + "</div>" +
        "</div>" +
      "</article>"
    );
  }).join("");
  window.__genPoster = (i) => genPoster(WORKS[i], i);

  // 卡片入场（复用 fx 的 reveal observer 不覆盖动态节点，这里单独观察）
  const cardIO = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); cardIO.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  $$(".work-card", grid).forEach((c) => cardIO.observe(c));

  /* ---------- 悬停视频预览 ---------- */
  if (canHover) {
    $$(".work-card", grid).forEach((card) => {
      const w = WORKS[+card.dataset.idx];
      if (!w.video) return;
      let v = null;
      card.addEventListener("mouseenter", () => {
        if (!v) {
          v = document.createElement("video");
          v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto";
          v.src = w.video;
          v.addEventListener("canplay", () => v.classList.add("on"));
          v.addEventListener("error", () => { v.remove(); v = null; });
          $(".work-media", card).appendChild(v);
        }
        v.play().catch(() => {});
      });
      card.addEventListener("mouseleave", () => {
        if (v) { v.pause(); v.classList.remove("on"); }
      });
    });
  }

  /* ---------- 分类筛选 ---------- */
  const filtersBox = $("#worksFilters");
  filtersBox.innerHTML = CATS.map((c, i) => {
    const n = c === "全部" ? WORKS.length : WORKS.filter((w) => w.category === c).length;
    return '<button class="filter-chip' + (i === 0 ? " active" : "") + '" data-cat="' + esc(c) + '">' +
      esc(c) + '<span class="chip-n">' + String(n).padStart(2, "0") + "</span></button>";
  }).join("");
  filtersBox.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    $$(".filter-chip", filtersBox).forEach((c) => c.classList.toggle("active", c === chip));
    const cat = chip.dataset.cat;
    $$(".work-card", grid).forEach((card) => {
      const show = cat === "全部" || card.dataset.cat === cat;
      card.classList.toggle("hide", !show);
      card.classList.remove("pop");
      if (show) { void card.offsetWidth; card.classList.add("pop"); }
    });
  });

  /* ---------- 作品弹窗 ---------- */
  const modal = $("#workModal");
  const modalMedia = $("#modalMedia");
  function openModal(i) {
    const w = WORKS[i];
    $("#modalTitle").textContent = w.title;
    $("#modalEn").textContent = w.titleEn || "";
    $("#modalMeta").innerHTML =
      "<span>分类 <b>" + esc(w.category) + "</b></span><span>年份 <b>" + esc(w.year) + "</b></span>" +
      "<span>客户 <b>" + esc(w.client) + "</b></span>" + (w.duration ? "<span>时长 <b>" + esc(w.duration) + "</b></span>" : "");
    $("#modalDesc").textContent = w.description || "";
    $("#modalTags").innerHTML = (w.tags || []).map((t) => "<span>" + esc(t) + "</span>").join("");
    const link = $("#modalLink");
    if (w.link) { link.href = w.link; link.hidden = false; } else link.hidden = true;

    modalMedia.innerHTML = "";
    if (w.video) {
      const v = document.createElement("video");
      v.src = w.video; v.controls = true; v.playsInline = true; v.preload = "auto";
      if (w.poster) v.poster = w.poster;
      v.addEventListener("error", () => {
        modalMedia.innerHTML = w.poster
          ? '<img src="' + esc(w.poster) + '" alt="' + esc(w.title) + '" />'
          : genPoster(w, i, true);
      });
      modalMedia.appendChild(v);
      v.play().catch(() => {});
    } else if (w.poster) {
      modalMedia.innerHTML = '<img src="' + esc(w.poster) + '" alt="' + esc(w.title) + '" />';
    } else {
      modalMedia.innerHTML = genPoster(w, i, true);
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const v = $("video", modalMedia);
    if (v) v.pause();
    setTimeout(() => { if (!modal.classList.contains("open")) modalMedia.innerHTML = ""; }, 300);
  }
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".work-card");
    if (card) openModal(+card.dataset.idx);
  });
  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".work-card");
      if (card) { e.preventDefault(); openModal(+card.dataset.idx); }
    }
  });
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* ================= 简历 ================= */
  $("#resumeBio").textContent = R.bio || "";
  $("#resumeMeta").innerHTML =
    (R.location ? "<span>📍 <b>" + esc(R.location) + "</b></span>" : "") +
    (R.email ? "<span>✉️ <b>" + esc(R.email) + "</b></span>" : "") +
    (R.phone ? "<span>☎ <b>" + esc(R.phone) + "</b></span>" : "") +
    "<span>● <b>档期开放</b></span>";

  $("#skillsList").innerHTML = (R.skills || []).map((s) =>
    '<div class="skill-row"><div class="skill-top"><span>' + esc(s.name) + '</span><span class="skill-pct">' + s.level + "%</span></div>" +
    '<div class="skill-bar"><i data-level="' + s.level + '"></i></div></div>'
  ).join("");
  new IntersectionObserver((es, ob) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      $$("#skillsList .skill-bar i").forEach((bar, i) => {
        setTimeout(() => { bar.style.width = bar.dataset.level + "%"; }, reduced ? 0 : i * 120);
      });
      ob.disconnect();
    });
  }, { threshold: 0.3 }).observe($("#skillsList"));

  $("#toolChips").innerHTML = tools.map((t) => '<span class="tool-chip">' + esc(t) + "</span>").join("");

  $("#timeline").innerHTML = (R.experience || []).map((x) =>
    '<div class="tl-item"><div class="tl-period">' + esc(x.period) + "</div>" +
    '<div class="tl-role">' + esc(x.role) + "</div>" +
    '<div class="tl-org">' + esc(x.org) + "</div>" +
    '<ul class="tl-points">' + (x.points || []).map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul></div>"
  ).join("");

  $("#eduList").innerHTML = (R.education || []).map((x) =>
    '<div class="edu-item"><div><div class="edu-school">' + esc(x.school) + '</div><div class="edu-detail">' + esc(x.detail) + "</div></div>" +
    '<div class="edu-period">' + esc(x.period) + "</div></div>"
  ).join("");

  if (R.awards && R.awards.length) {
    $("#awardsPanel").hidden = false;
    $("#awardsList").innerHTML = R.awards.map((a) =>
      '<li><span class="aw-year">' + esc(a.year) + "</span><span>" + esc(a.text) + "</span></li>"
    ).join("");
  }

  /* ---------- PDF 按钮：文件存在才显示 ---------- */
  const pdfBtn = $("#pdfBtn");
  if (R.resumePdf) {
    pdfBtn.href = R.resumePdf;
    if (location.protocol === "file:") {
      pdfBtn.hidden = false; // 本地双击打开时无法探测，直接显示
    } else {
      fetch(R.resumePdf, { method: "HEAD" })
        .then((r) => { if (r.ok) pdfBtn.hidden = false; })
        .catch(() => {});
    }
  }

  /* ================= 社交链接 ================= */
  $("#socials").innerHTML = (R.socials || []).map((s) =>
    '<a class="social-link" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + " ↗</a>"
  ).join("");
})();
/* ============================================================
 * fx.js — 轻量交互（干净风格）
 * 滚动显现 / 导航状态 / 滚动进度 / 移动端菜单
 * 一般不需要改这里。
 * ============================================================ */
(function () {
  "use strict";
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 滚动显现 ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- 导航 & 滚动进度 ---------- */
  const nav = $("#nav"), bar = $("#scrollBar");
  function onScroll() {
    if (nav) nav.classList.toggle("scrolled", scrollY > 24);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 移动端菜单 ---------- */
  const burger = $("#navBurger"), links = $("#navLinks");
  if (burger && links) {
    burger.addEventListener("click", () => {
      burger.classList.toggle("open");
      links.classList.toggle("open");
    });
    links.addEventListener("click", (e) => {
      if (e.target.tagName === "A") { burger.classList.remove("open"); links.classList.remove("open"); }
    });
  }
})();
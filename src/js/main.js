// src/js/main.js
import { initNav, initHeaderOnScroll, initToTop } from "./nav.js";
import { initTheme } from "./theme.js";
import { initFaq } from "./faq.js";
import { initPricing } from "./pricing.js";
import { initSlider } from "./slider.js";
import { initReveal } from "./reveal.js";

function runAllModules() {
  initNav();
  initHeaderOnScroll();
  initToTop();
  initTheme();
  initFaq();
  initPricing();
  initSlider();
  initReveal();
}

// Chạy lần đầu khi tải trang
runAllModules();

// Đảm bảo chạy lại hiệu ứng khi chuyển trang qua Back/Forward/Link trong Live Server
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    runAllModules();
  }
});
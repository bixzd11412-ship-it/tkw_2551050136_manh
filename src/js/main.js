// src/js/main.js
import { initNav, initHeaderOnScroll, initToTop } from "./nav.js";
import { initTheme } from "./theme.js";
import { initFaq } from "./faq.js";
import { initPricing } from "./pricing.js";
import { initSlider } from "./slider.js";
import { initReveal } from "./reveal.js";
import { initContactForm } from "./contact.js";
import { initRecords } from "./records.js";

function runAllModules() {
  initNav();
  initHeaderOnScroll();
  initToTop();
  initTheme();
  initFaq();
  initPricing();
  initSlider();
  initReveal();
  initContactForm();
  initRecords();
}

// Chạy lần đầu khi tải trang
runAllModules();

// Đảm bảo chạy lại hiệu ứng khi chuyển trang qua Back/Forward/Link trong Live Server
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    runAllModules();
  }
});
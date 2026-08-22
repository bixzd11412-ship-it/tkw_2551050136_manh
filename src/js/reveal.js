// Scroll Reveal Module
export function initReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (items.length === 0) return;

  // Kiểm tra cài đặt hệ điều hành người dùng (Rối loạn tiền đình / Tối ưu chuyển động)
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((el) => el.classList.add("opacity-100", "translate-y-0"));
    return;
  }

  // Cấu hình CSS transition sẵn cho các phần tử
  items.forEach((el) => {
    el.classList.add("transition-all", "duration-700", "opacity-0", "translate-y-8");
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("opacity-0", "translate-y-8");
          entry.target.classList.add("opacity-100", "translate-y-0");
          obs.unobserve(entry.target); // Hủy theo dõi sau khi đã xuất hiện
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((el) => observer.observe(el));
}
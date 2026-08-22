// Accordion FAQ Module
export function initFaq() {
  const root = document.getElementById("faq");
  if (!root) return;

  root.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-faq-trigger]");
    if (!trigger) return;

    const willOpen = trigger.getAttribute("aria-expanded") !== "true";
    const allTriggers = root.querySelectorAll("[data-faq-trigger]");

    // Đóng toàn bộ các mục khác
    allTriggers.forEach((t) => {
      t.setAttribute("aria-expanded", "false");
      const content = t.nextElementSibling;
      const icon = t.querySelector("svg");
      if (content) content.classList.add("hidden");
      if (icon) icon.classList.remove("rotate-180");
    });

    // Nếu mục đang chọn chưa mở -> Tiến hành mở
    if (willOpen) {
      trigger.setAttribute("aria-expanded", "true");
      const content = trigger.nextElementSibling;
      const icon = trigger.querySelector("svg");
      if (content) content.classList.remove("hidden");
      if (icon) icon.classList.add("rotate-180");
    }
  });
}
export function initPricing() {
  const toggleBtn = document.getElementById("pricing-toggle");
  if (!toggleBtn) return;

  const priceEls = document.querySelectorAll("[data-price]");
  const periodEls = document.querySelectorAll("[data-price-period]");

  const formatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  });

  toggleBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const isYearly = toggleBtn.getAttribute("aria-checked") !== "true";
    
    // Chỉ toggle aria-checked ở button
    toggleBtn.setAttribute("aria-checked", String(isYearly));

    priceEls.forEach((el) => {
      const amount = isYearly ? el.dataset.yearly : el.dataset.monthly;
      if (amount !== undefined) {
        el.textContent = formatter.format(Number(amount));
      }
    });

    periodEls.forEach((el) => {
      el.textContent = isYearly ? "/ năm" : "/ tháng";
    });
  });
}
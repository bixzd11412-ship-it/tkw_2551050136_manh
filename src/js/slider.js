// Testimonial Slider Module
export function initSlider() {
  const root = document.getElementById("testimonial-slider");
  if (!root) return;

  const track = root.querySelector(".slider-track");
  const slides = Array.from(root.querySelectorAll(".slide"));
  const dotsContainer = root.querySelector(".slider-dots");

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let timer = null;

  // 1. Tự động sinh chấm chỉ số (Dots)
  dotsContainer.innerHTML = "";
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Chuyển tới slide ${i + 1}`);
    dot.className = `h-2.5 rounded-full transition-all duration-300 ${
      i === 0 ? "bg-brand-600 w-6" : "bg-line hover:bg-muted w-2.5"
    }`;
    dot.addEventListener("click", () => go(i));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.children);

  // 2. Hàm dịch chuyển Slide (Công thức chuẩn Buổi 4)
  function go(next) {
    // Vòng tròn cả hai chiều, lo triệt để việc vượt quá số lượng slide
    currentIndex = (next + slides.length) % slides.length;

    // Dịch chuyển track theo đúng tỉ lệ 100% của từng slide
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Cập nhật trạng thái inert cho các slide bị ẩn (Chuẩn tiếp cận)
    slides.forEach((s, i) => {
      s.toggleAttribute("inert", i !== currentIndex);
    });

    // Cập nhật trạng thái active cho dấu chấm
    dots.forEach((d, i) => {
      d.classList.toggle("bg-brand-600", i === currentIndex);
      d.classList.toggle("w-6", i === currentIndex);
      d.classList.toggle("bg-line", i !== currentIndex);
      d.classList.toggle("w-2.5", i !== currentIndex);
    });
  }

  // 3. Tự động chạy slider (Auto-play)
  function start() {
    if (timer) return;
    // Xóa interval cũ trước khi tạo cái mới tránh chạy chồng lớp
    clearInterval(timer);
    timer = setInterval(() => {
      go(currentIndex + 1);
    }, 4000);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  // Lắng nghe các sự kiện dừng/chạy thông minh
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () =>
    document.hidden ? stop() : start()
  );

  start();
}
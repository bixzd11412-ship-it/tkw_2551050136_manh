// Nav & Header Module

// Nhiệm vụ 1: Nút Lên Đầu Trang (> 400px)
export function initToTop() {
  const toTopBtn = document.getElementById("to-top");
  if (!toTopBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      toTopBtn.classList.remove("hidden");
      toTopBtn.classList.add("flex");
    } else {
      toTopBtn.classList.add("hidden");
      toTopBtn.classList.remove("flex");
    }
  });

  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Nhiệm vụ 2: Menu Mobile với 4 chạm & Phản ứng khi cuộn
export function initNav() {
  const openBtn = document.getElementById("open-menu-btn");
  const closeBtn = document.getElementById("close-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (!mobileMenu || !openBtn) return;

  function setOpen(open) {
    mobileMenu.classList.toggle("hidden", !open);
    openBtn.setAttribute("aria-expanded", String(open));
    openBtn.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    document.body.classList.toggle("overflow-hidden", open);

    if (open) {
      closeBtn?.focus();
    } else {
      openBtn.focus();
    }
  }

  // Sự kiện Click mở/đóng
  openBtn.addEventListener("click", () => setOpen(true));
  closeBtn?.addEventListener("click", () => setOpen(false));

  // Cách đóng 1: Phím ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileMenu.classList.contains("hidden")) {
      setOpen(false);
    }
  });

  // Cách đóng 2: Bấm ra ngoài vùng menu
  mobileMenu.addEventListener("click", (e) => {
    if (e.target === mobileMenu) setOpen(false);
  });

  // Đóng menu khi bấm vào link điều hướng mobile
  const mobileLinks = mobileMenu.querySelectorAll("a");
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  // Cách đóng 3: Phóng lớn màn hình lên Desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768 && !mobileMenu.classList.contains("hidden")) {
      setOpen(false);
    }
  });
}

// Nhiệm vụ 2: Header khi cuộn dùng IntersectionObserver (không lắng nghe scroll)
export function initHeaderOnScroll() {
  const header = document.getElementById("header");
  const sentinel = document.getElementById("nav-sentinel");

  if (!header || !sentinel) return;

  const observer = new IntersectionObserver(([entry]) => {
    const isScrolled = !entry.isIntersecting;
    header.classList.toggle("shadow-md", isScrolled);
  });

  observer.observe(sentinel);
}
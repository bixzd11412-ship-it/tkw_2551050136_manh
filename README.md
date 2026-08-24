# TKW - PC Builder Pro (tkw_2551050136_manh)

🌐 **Demo Live Website:** https://bixzd11412-ship-it.github.io/tkw_2551050136_manh/

    **Figma design link:** https://www.figma.com/design/NZbH1YL57G4PTmchTfTAf0/tkw_2551050136_manh?node-id=0-1&t=iRHbjqdwlyAHMIeB-1

---

## Thông tin dự án
* **Chủ đề:** Chọn linh kiện máy tính
* **Sản phẩm:** Trang web giúp xây dựng cấu hình máy tính
* **MSSV:** 2551050136
---
## Danh sách tính năng chính

* **Kiến trúc dữ liệu động (Buổi 5):**
  * Tải và render dữ liệu động từ file `data/records.json` (30 bản ghi).
  * Áp dụng mô hình **State $\rightarrow$ Render** tập trung, xử lý đồng bộ 4 trạng thái giao diện: *Loading*, *Error*, *Empty*, *Data*.
  * Bộ lọc dữ liệu đa chiều: Tìm kiếm realtime (Debounce 300ms), lọc theo phân khúc (Gaming/Workstation/Office), trạng thái và sắp xếp theo ngày/chi phí.
  * Đồng bộ dữ liệu tạm thời với `localStorage` (hỗ trợ xóa bản ghi và khôi phục dữ liệu mẫu).
* **Xử lý Form & Validation (Buổi 5):**
  * Kiểm tra dữ liệu form liên hệ (`contact.html`) bằng **Constraint Validation API** ngầm.
  * Tắt thông báo mặc định bằng `novalidate` để hiển thị lỗi Tiếng Việt custom tùy chỉnh.
  * Gắn `aria-invalid="true"` và tự động nhảy tiêu điểm (`focus()`) về ô lỗi đầu tiên.
* **Giao diện & Tương tác:**
  * Đồng bộ Dark Mode / Light Mode chống nhấp nháy màn hình (FOUC).
  * Chuyển đổi gói cước linh hoạt tháng/năm ở trang Bảng giá (`pricing.html`)[cite: 1].
  * Hero Section Slideshow hỗ trợ tự động và chuyển ảnh thủ công.
---

## Thiết kế & Design System

* **Màu thương hiệu (Brand):** Màu cam (`--color-brand-600: #F26522`)
* **Màu nhấn (Accent):** Màu xanh (`--color-accent-500: #0071E3`, `--color-accent-600: #0056B3`)
* **Màu chữ chính (Ink):** `#1A202C`
* **Màu chữ phụ (Muted):** `#718096`
* **Màu nền (Surface):** Nền sáng `#FFFFFF` / Nền tối `#121212`
* **Viền (Line):** `#E2E8F0`
* **Phông tiêu đề:** `--font-display: "Be Vietnam Pro", system-ui, sans-serif`
* **Phông nội dung:** `--font-body: "Be Vietnam Pro", system-ui, sans-serif`
* **Bo góc:** `8px` (`--radius-card: 0.875rem`)

### Bảng quy đổi Figma to TailwindCSS:
* `2px` -> `rounded-sm`
* `4px` -> `rounded`
* `6px` -> `rounded-md`
* `8px` -> `rounded-lg`
* `12px` -> `rounded-xl`
* `16px` -> `rounded-2xl`
* `24px` -> `rounded-3xl`
* `9999px` -> `rounded-full`

### Các Breakpoints Responsive:
* `sm`: `640px` (Điện thoại ngang)
* `md`: `768px` (Máy tính bảng)
* `lg`: `1024px` (Laptop)
* `xl`: `1280px` (Màn hình Desktop)
* `2xl`: `1536px` (Màn hình lớn)

---

## Tương tác tự chọn
* **Tính năng:** Slideshow chuyển đổi hình ảnh tự động / thủ công tại Hero Section.
* **Mục đích sử dụng:** Giúp người dùng hình dung trực quan các phong cách phối màu PC Builder (White Theme, RGB Dark, Panoramic Glass) ngay khi vừa truy cập trang web, từ đó nhanh chóng đưa ra quyết định lựa chọn cấu hình phù hợp với nhu cầu.

---
**Hướng dẫn cài đặt, chạy dự án**
1. Chạy chế độ phát triển (Development): npm run dev
2. Biên dịch sản phẩm (Build Production): npm run build
3. Chạy thử bản Build cục bộ: npx serve .

---
**3 điều tôi sẽ làm lại nếu có thêm thời gian**
- Tối ưu hóa hiệu năng Render bằng Virtual Scroll
- Xử lý toàn diện hơn cờ Custom Validity cho Form
- Bổ sung Unit Test tự động
---
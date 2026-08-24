export function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
  
    // 1. Tắt bong bóng báo lỗi mặc định của trình duyệt
    form.setAttribute("novalidate", "");
  
    // 2. Hàm trả về thông báo lỗi bằng Tiếng Việt
    function messageFor(field) {
      const v = field.validity;
      if (v.valueMissing) return "Vui lòng điền mục này.";
      if (v.typeMismatch) return "Email chưa đúng dạng, ví dụ: chuvua@gmail.com";
      if (v.patternMismatch) return "Nhập đúng định dạng theo yêu cầu.";
      if (v.tooShort) return `Vui lòng nhập tối thiểu ${field.minLength} ký tự.`;
      return "";
    }
  
    // 3. Kiểm tra từng trường dữ liệu
    function validateField(field) {
      const errorBox = field.parentElement.querySelector(".error-msg");
      const msg = messageFor(field);
  
      if (!field.checkValidity()) {
        field.setAttribute("aria-invalid", "true");
        if (errorBox) {
          errorBox.textContent = msg;
          errorBox.classList.remove("hidden");
        }
        return false;
      } else {
        field.removeAttribute("aria-invalid");
        if (errorBox) {
          errorBox.textContent = "";
          errorBox.classList.add("hidden");
        }
        return true;
      }
    }
  
    // Xóa thông báo lỗi khi người dùng nhập
    form.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("input", () => validateField(field));
    });
  
    // Xử lý gửi form
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = Array.from(form.querySelectorAll("input, textarea"));
      let firstInvalidField = null;
  
      fields.forEach((field) => {
        const isValid = validateField(field);
        if (!isValid && !firstInvalidField) {
          firstInvalidField = field;
        }
      });
  
      // 4. Tự nhảy tiêu điểm về ô sai đầu tiên
      if (firstInvalidField) {
        firstInvalidField.focus();
      } else {
        alert("Cảm ơn bạn! Phản hồi đã được gửi thành công.");
        form.reset();
        fields.forEach((field) => {
          field.removeAttribute("aria-invalid");
          const errorBox = field.parentElement.querySelector(".error-msg");
          if (errorBox) {
            errorBox.textContent = "";
            errorBox.classList.add("hidden");
          }
        });
      }
    });
  }
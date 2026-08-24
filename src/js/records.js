// src/js/records.js

// 1. Quản lý trạng thái ứng dụng (State)
const state = {
    records: [],
    query: "",
    category: "all",
    status: "all",
    sort: "date-desc",
    loading: true,
    error: null,
  };
  
  // 2. Hàm Debounce hoãn thực thi tìm kiếm (Nhiệm vụ 2)
  function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
      clearTimeout(timerId);
      timerId = setTimeout(() => fn(...args), delay);
    };
  }
  
  // 3. Hàm thuần túy lọc & sắp xếp dữ liệu (Không đụng DOM)
  function visibleRecords() {
    const q = state.query.trim().toLowerCase();
    
    const sorters = {
      "date-desc": (a, b) => b.date.localeCompare(a.date),
      "amount-desc": (a, b) => b.amount - a.amount,
    };
  
    return state.records
      .filter((r) => state.category === "all" || r.category === state.category)
      .filter((r) => state.status === "all" || r.status === state.status)
      .filter(
        (r) =>
          !q ||
          r.trader.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q)
      )
      .sort(sorters[state.sort] || sorters["date-desc"]);
  }
  
  // 4. Tạo 1 dòng HTML từ <template> (Chống XSS bằng textContent)
  function buildRow(record) {
    const template = document.getElementById("row-template");
    if (!template) return document.createElement("tr");
  
    const row = template.content.firstElementChild.cloneNode(true);
  
    // Gán giá trị an toàn qua textContent
    row.querySelector("[data-cell='id']").textContent = record.id;
    row.querySelector("[data-cell='trader']").textContent = record.trader;
    row.querySelector("[data-cell='category']").textContent = record.category;
    row.querySelector("[data-cell='weight']").textContent = record.weight.toLocaleString("vi-VN");
    row.querySelector("[data-cell='amount']").textContent = record.amount.toLocaleString("vi-VN") + " đ";
    row.querySelector("[data-cell='date']").textContent = record.date;
  
    // Render Badge trạng thái
    const statusCell = row.querySelector("[data-cell='status']");
    const isChot = record.status === "da-chot";
    statusCell.innerHTML = `
      <span class="inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold ${
        isChot
          ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300"
      }">
        ${isChot ? "Đã chốt" : "Chờ duyệt"}
      </span>
    `;
  
    // Xử lý sự kiện Xóa bản ghi
    const deleteBtn = row.querySelector("[data-action='delete']");
    if (deleteBtn) {
      deleteBtn.addEventListener("click", () => deleteRecord(record.id));
    }
  
    return row;
  }
  
  // 5. Hàm Render giao diện theo 4 trạng thái
  function render() {
    const loadingEl = document.getElementById("state-loading");
    const errorEl = document.getElementById("state-error");
    const emptyEl = document.getElementById("state-empty");
    const dataEl = document.getElementById("state-data");
    const tbody = document.getElementById("records-tbody");
    const errorMsg = document.getElementById("error-message");
  
    if (!loadingEl || !errorEl || !emptyEl || !dataEl || !tbody) return;
  
    // Trạng thái 1: Loading
    if (state.loading) {
      loadingEl.classList.remove("hidden");
      errorEl.classList.add("hidden");
      emptyEl.classList.add("hidden");
      dataEl.classList.add("hidden");
      return;
    }
  
    loadingEl.classList.add("hidden");
  
    // Trạng thái 2: Lỗi
    if (state.error) {
      errorEl.classList.remove("hidden");
      emptyEl.classList.add("hidden");
      dataEl.classList.add("hidden");
      if (errorMsg) errorMsg.textContent = state.error;
      return;
    }
  
    errorEl.classList.add("hidden");
  
    // Lấy danh sách sau lọc
    const recordsToDisplay = visibleRecords();
  
    // Trạng thái 3: Rỗng
    if (recordsToDisplay.length === 0) {
      emptyEl.classList.remove("hidden");
      dataEl.classList.add("hidden");
      return;
    }
  
    // Trạng thái 4: Có dữ liệu (Cập nhật DOM trong 1 lần)
    emptyEl.classList.add("hidden");
    dataEl.classList.remove("hidden");
  
    tbody.replaceChildren(...recordsToDisplay.map(buildRow));
  }
  
  // 6. Lưu dữ liệu xuống localStorage
  function saveToLocalStorage() {
    localStorage.setItem("pc_builder_records", JSON.stringify(state.records));
  }
  
  // 7. Thao tác Xóa bản ghi
  function deleteRecord(id) {
    if (confirm(`Bạn có chắc muốn xóa cấu hình mã ${id}?`)) {
      state.records = state.records.filter((r) => r.id !== id);
      saveToLocalStorage();
      render();
    }
  }
  
  // 8. Nạp dữ liệu từ Fetch / LocalStorage
  async function loadRecords() {
    state.loading = true;
    state.error = null;
    render();
  
    try {
      const localData = localStorage.getItem("pc_builder_records");
  
      if (localData) {
        state.records = JSON.parse(localData);
      } else {
        const res = await fetch("./data/records.json");
        if (!res.ok) {
          throw new Error(`Máy chủ trả về mã lỗi: ${res.status}`);
        }
        const data = await res.json();
        state.records = data;
        saveToLocalStorage();
      }
    } catch (err) {
      state.error = `Không tải được dữ liệu: ${err.message}`;
    } finally {
      state.loading = false;
      render();
    }
  }
  
  // 9. Khôi phục dữ liệu mẫu
  async function resetToDefaultData() {
    if (confirm("Khôi phục lại 30 bản ghi mẫu ban đầu?")) {
      localStorage.removeItem("pc_builder_records");
      await loadRecords();
    }
  }
  
  // 10. Khởi tạo Module và Lắng nghe sự kiện
  export function initRecords() {
    const searchInput = document.getElementById("search-input");
    const filterCategory = document.getElementById("filter-category");
    const filterStatus = document.getElementById("filter-status");
    const sortSelect = document.getElementById("sort-select");
    const resetBtn = document.getElementById("reset-db-btn");
  
    // Kiểm tra nếu đang ở trang records.html mới gán sự kiện
    if (!searchInput || !tbodyExists()) return;
  
    // Lắng nghe tìm kiếm có Debounce 300ms
    searchInput.addEventListener(
      "input",
      debounce((e) => {
        state.query = e.target.value;
        render();
      }, 300)
    );
  
    // Lắng nghe Filter Nhóm
    if (filterCategory) {
      filterCategory.addEventListener("change", (e) => {
        state.category = e.target.value;
        render();
      });
    }
  
    // Lắng nghe Filter Trạng thái
    if (filterStatus) {
      filterStatus.addEventListener("change", (e) => {
        state.status = e.target.value;
        render();
      });
    }
  
    // Lắng nghe Sắp xếp
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        state.sort = e.target.value;
        render();
      });
    }
  
    // Nút khôi phục dữ liệu
    if (resetBtn) {
      resetBtn.addEventListener("click", resetToDefaultData);
    }
  
    // Nạp dữ liệu ban đầu
    loadRecords();
  }
  
  function tbodyExists() {
    return Boolean(document.getElementById("records-tbody"));
  }
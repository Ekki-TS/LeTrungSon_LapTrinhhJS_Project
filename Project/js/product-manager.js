// ================= DATA =================
let products = JSON.parse(localStorage.getItem("products")) || [
    {
        id: "SP001",
        name: "iPhone 13",
        price: 20000000,
        quantity: 10,
        discount: 10,
        category: "Điện thoại",
        status: "active",
        createdAt: Date.now()
    },
    {
        id: "SP002",
        name: "Samsung Galaxy S22",
        price: 18000000,
        quantity: 8,
        discount: 5,
        category: "Điện thoại",
        status: "active",
        createdAt: Date.now()
    },
    {
        id: "SP003",
        name: "Xiaomi Redmi Note 12",
        price: 6000000,
        quantity: 15,
        discount: 0,
        category: "Điện thoại",
        status: "inactive",
        createdAt: Date.now()
    },
    {
        id: "SP004",
        name: "MacBook Air M1",
        price: 22000000,
        quantity: 5,
        discount: 15,
        category: "Laptop",
        status: "active",
        createdAt: Date.now()
    },
    {
        id: "SP005",
        name: "Dell XPS 13",
        price: 25000000,
        quantity: 6,
        discount: 10,
        category: "Laptop",
        status: "inactive",
        createdAt: Date.now()
    },
    {
        id: "SP006",
        name: "HP Pavilion 15",
        price: 15000000,
        quantity: 7,
        discount: 5,
        category: "Laptop",
        status: "active",
        createdAt: Date.now()
    },
    {
        id: "SP007",
        name: "Tai nghe AirPods Pro",
        price: 5000000,
        quantity: 20,
        discount: 20,
        category: "Phụ kiện",
        status: "active",
        createdAt: Date.now()
    },
    {
        id: "SP008",
        name: "Loa JBL Charge 5",
        price: 4000000,
        quantity: 12,
        discount: 10,
        category: "Phụ kiện",
        status: "inactive",
        createdAt: Date.now()
    },
    {
        id: "SP009",
        name: "Chuột Logitech MX Master 3",
        price: 2500000,
        quantity: 9,
        discount: 0,
        category: "Phụ kiện",
        status: "active",
        createdAt: Date.now()
    },
    {
        id: "SP010",
        name: "Bàn phím cơ Keychron K6",
        price: 3000000,
        quantity: 11,
        discount: 5,
        category: "Phụ kiện",
        status: "active",
        createdAt: Date.now()
    }
];

if (!localStorage.getItem("products")) {
    localStorage.setItem("products", JSON.stringify(products));
}
let categories = JSON.parse(localStorage.getItem("categories")) || [];

let currentPage = 1;
const perPage = 8;

let searchKeyword = "";
let currentStatusFilter = "";
let currentCategoryFilter = "";
let currentSort = null;

let hasSelectedFilter = false;
let editingId = null;

// ================= DOM =================
const tbody = document.getElementById("productTable");
const pagination = document.querySelector(".pagination");

// ================= STORAGE =================
function saveLocal() {
    localStorage.setItem("products", JSON.stringify(products));
}

// ================= FORMAT =================
const formatVND = (v) =>
    v?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";

// ================= TOAST =================
function showToast(message) {
    const container = document.getElementById("toast-container");

    const toast = document.createElement("div");
    toast.className = "toast-success";
    toast.innerHTML = `
    <div class="icon-check">✓</div>
    <div>
      <div style="font-weight:600">Thành công</div>
      <div style="font-size:13px">${message}</div>
    </div>
  `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("fade-out");
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

// ================= CONFIRM =================
function customConfirm({ title, message, type = "default", onConfirm }) {
    const modal = document.getElementById("confirmModal");
    const btnOk = document.getElementById("btnConfirmOk");

    const icon = document.getElementById("confirmIcon");

    document.getElementById("confirmTitle").innerText = title;
    document.getElementById("confirmMessage").innerText = message;

    // reset class
    modal.classList.remove("modal-danger", "modal-default");

    if (type === "danger") {
        modal.classList.add("modal-danger");
        btnOk.innerText = "Xóa";
    } else {
        modal.classList.add("modal-default");
        btnOk.innerText = "Đồng ý";
    }

    modal.style.display = "flex";

    btnOk.onclick = () => {
        onConfirm();
        modal.style.display = "none";
    };

    document.getElementById("btnConfirmCancel").onclick = () => {
        modal.style.display = "none";
    };
}

// ================= FILTER =================
function getFilteredData() {
    let data = [...products];

    if (searchKeyword) {
        data = data.filter((p) =>
            p.name.toLowerCase().includes(searchKeyword.toLowerCase())
        );
    }

    if (currentStatusFilter && currentStatusFilter !== "all") {
        data = data.filter((p) => p.status === currentStatusFilter);
    }

    if (currentCategoryFilter && currentCategoryFilter !== "all") {
        data = data.filter((p) => p.category === currentCategoryFilter);
    }

    if (currentSort === "name") {
        data.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (currentSort === "price") {
        data.sort((a, b) => a.price - b.price);
    }

    return data;
}

// ================= RENDER =================
function renderTable() {
    if (!hasSelectedFilter) {
        tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center;padding:20px;color:#888">
          Vui lòng chọn trạng thái để hiển thị sản phẩm
        </td>
      </tr>
    `;
        pagination.innerHTML = "";
        return;
    }

    const data = getFilteredData();
    const start = (currentPage - 1) * perPage;
    const list = data.slice(start, start + perPage);

    if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center">Không có dữ liệu</td></tr>`;
    } else {
        tbody.innerHTML = list
            .map(
                (p) => `
      <tr>
        <td>${p.id}</td>
        <td><b>${p.name}</b></td>
        <td>${formatVND(p.price)}</td>
        <td>${p.quantity}</td>
        <td>${p.discount}%</td>
        <td>
          <span class="status ${p.status}">
            ${p.status === "active" ? "Đang hoạt động" : "Ngừng hoạt động"}
          </span>
        </td>
        <td class="actions">
        <img src="../icons/delete.png" onclick="deleteProduct('${p.id}','${p.name}')">
          <img src="../icons/edit.png" onclick="openEdit('${p.id}')">
        </td>
      </tr>
    `
            )
            .join("");
    }

    renderPagination(data.length);
}

// ================= PAGINATION =================
function renderPagination(total) {
    let totalPages = Math.ceil(total / perPage);
    if (totalPages <= 1) {
        pagination.innerHTML = "";
        return;
    }

    let html = "";

    // 🔹 Nút PREV
    html += `
        <button class="page-arrow" 
            ${currentPage === 1 ? "disabled" : ""} 
            onclick="prevPage()">←</button>
    `;

    // 🔹 Danh sách số trang
    for (let i = 1; i <= totalPages; i++) {
        html += `
            <button class="page-btn ${i === currentPage ? "active" : ""}" 
                onclick="changePage(${i})">${i}</button>
        `;
    }

    // 🔹 Nút NEXT
    html += `
        <button class="page-arrow" 
            ${currentPage === totalPages ? "disabled" : ""} 
            onclick="nextPage()">→</button>
    `;

    pagination.innerHTML = html;
}

function changePage(p) {
    currentPage = p;
    renderTable();
}

// ================= SORT =================
function toggleSort(th) {
    document.querySelectorAll("th").forEach((t) =>
        t.classList.remove("active")
    );
    th.classList.add("active");

    if (th.innerText.includes("Tên")) currentSort = "name";
    else if (th.innerText.includes("Giá")) currentSort = "price";

    renderTable();
}

// ================= CRUD =================
function addProduct() {
    clearErrors();

    let id = document.getElementById("addId").value.trim();
    let name = document.getElementById("addName").value.trim();
    let price = document.getElementById("addPrice").value.trim();
    let quantity = document.getElementById("addQuantity").value.trim();
    let discount = document.getElementById("addDiscount").value.trim();
    let category = document.getElementById("addCategory").value;
    let status = document.querySelector("input[name='addStatus']:checked");

    let valid = true;

    if (!id) {
        setError("addId", "Mã sản phẩm không được để trống");
        valid = false;
    }

    if (!name) {
        setError("addName", "Tên sản phẩm không được để trống");
        valid = false;
    }

    if (!price) {
        setError("addPrice", "Giá không được để trống");
        valid = false;
    } else if (price <= 0) {
        setError("addPrice", "Giá phải > 0");
        valid = false;
    }

    if (quantity === "" || quantity < 0) {
        setError("addQuantity", "Số lượng không hợp lệ");
        valid = false;
    }

    if (discount < 0 || discount > 100) {
        setError("addDiscount", "Giảm giá từ 0 - 100%");
        valid = false;
    }

    if (!category) {
        setError("addCategory", "Vui lòng chọn danh mục");
        valid = false;
    }

    if (!status) {
        setError("addStatus", "Chọn trạng thái");
        valid = false;
    }

    if (!valid) return;

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products.unshift({
        id,
        name,
        price: Number(price),
        quantity: Number(quantity),
        discount: Number(discount),
        category,
        status: status.value,
        createdAt: Date.now()
    });

    localStorage.setItem("products", JSON.stringify(products));

    closeModal();              // ✅ đóng modal
    renderTable();          // ✅ render lại
    showToast("Thêm sản phẩm thành công"); // ✅ toast

    // reset form
    document.getElementById("addId").value = "";
    document.getElementById("addName").value = "";
    document.getElementById("addPrice").value = "";
    document.getElementById("addQuantity").value = "";
    document.getElementById("addDiscount").value = "";
}

function deleteProduct(id, name) {
    customConfirm({
        title: "Xác nhận",
        message: `Xóa ${name}?`,
        onConfirm: () => {
            products = products.filter((p) => p.id !== id);
            saveLocal();
            renderTable();
            showToast("Đã xóa");
        },
    });
}

function openEdit(id) {
    editingId = id;
    const p = products.find((x) => x.id === id);

    editId.value = p.id;
    editName.value = p.name;
    editPrice.value = p.price;

    openModal("editModal");
}

function saveEdit() {
    const p = products.find((x) => x.id === editingId);

    p.name = editName.value;
    p.price = +editPrice.value;

    saveLocal();
    closeModal();
    renderTable();
    showToast("Cập nhật thành công");
}

// ================= MODAL =================
function openModal(id) {
    document.getElementById(id).style.display = "flex";
}

function closeModal(id) {
    if (id) {
        document.getElementById(id).style.display = "none";
    } else {
        document.querySelectorAll(".modal-overlay")
            .forEach(m => m.style.display = "none");
    }
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".modal-overlay").forEach(modal => {
        modal.addEventListener("click", (e) => {
            // 👉 chỉ đóng khi click đúng vùng overlay (bên ngoài)
            if (e.target === modal) {
                closeModal();
            }
        });
    });
    const btnAdd = document.getElementById("btnAddProduct");

    if (btnAdd) {
        btnAdd.addEventListener("click", addProduct);
    }
    // ===== DROPDOWN =====
    avatarBtn.onclick = (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle("show");
    };

    document.onclick = () => dropdownMenu.classList.remove("show");

    dropdownMenu.onclick = (e) => e.stopPropagation();

    // ===== LOGOUT =====
    logoutBtn.onclick = () => {
        customConfirm({
            title: "Đăng xuất",
            message: "Bạn có chắc chắn muốn đăng xuất khỏi hệ thống?",
            onConfirm: () => {
                localStorage.removeItem("user");
                window.location.href = "../pages/login.html";
            }
        });
    };

    // ===== CATEGORY SELECT =====
    const html = categories
        .map((c) => `<option value="${c.name}">${c.name}</option>`)
        .join("");

    addCategory.innerHTML = html;
    editCategory.innerHTML = html;
    filterCategory.innerHTML =
        `<option value="" disabled selected hidden>Chọn danh mục</option>` +
        `<option value="all">Tất cả</option>` +
        html;

    // ===== FILTER =====
    filterStatus.onchange = function () {
        if (this.value !== "") {
            currentStatusFilter = this.value;
            hasSelectedFilter = true;
            renderTable();
        }
    };

    filterCategory.onchange = function () {
        if (this.value !== "") {
            currentCategoryFilter = this.value;
            hasSelectedFilter = true;
            renderTable();
        }
    };

    searchInput.oninput = (e) => {
        searchKeyword = e.target.value.trim();
        renderTable();
    };

    // ===== NAV =====
    document.querySelectorAll(".menu li").forEach((item) => {
        item.onclick = () => {
            const page = item.getAttribute("data-page");
            if (page) window.location.href = page;
        };
    });

    renderTable();
});

function clearErrors() {
    document.querySelectorAll(".error-text").forEach(el => el.innerText = "");
    document.querySelectorAll(".form-control").forEach(el => el.classList.remove("error-border"));
}

function setError(id, message) {
    const input = document.getElementById(id);
    const errorSpan = document.getElementById(id + "Error");

    if (input) input.classList.add("error-border");
    if (errorSpan) errorSpan.innerText = message;
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderTable();
    }
}

function nextPage() {
    if (currentPage < Math.ceil(getFilteredData().length / perPage)) {
        currentPage++;
        renderTable();
    }
}
let categories = JSON.parse(localStorage.getItem("categories"));

if (!categories) {
    categories = [
        { id: "DM001", name: "Quần áo", status: "active", createdAt: Date.now() },
        { id: "DM002", name: "Kính mắt", status: "stop", createdAt: Date.now() },
        { id: "DM003", name: "Giày dép", status: "active", createdAt: Date.now() },
        { id: "DM004", name: "Thời trang nam", status: "stop", createdAt: Date.now() },
        { id: "DM005", name: "Thời trang nữ", status: "stop", createdAt: Date.now() },
        { id: "DM006", name: "Hoa quả", status: "stop", createdAt: Date.now() },
        { id: "DM007", name: "Rau", status: "active", createdAt: Date.now() },
        { id: "DM008", name: "Điện thoại", status: "stop", createdAt: Date.now() },
        { id: "DM009", name: "Laptop", status: "active", createdAt: Date.now() },
        { id: "DM010", name: "Đồng hồ", status: "active", createdAt: Date.now() },
        { id: "DM011", name: "Mỹ phẩm", status: "active", createdAt: Date.now() },
        { id: "DM012", name: "Nước hoa", status: "stop", createdAt: Date.now() },
        { id: "DM013", name: "Trang sức", status: "active", createdAt: Date.now() },
        { id: "DM014", name: "Túi xách", status: "active", createdAt: Date.now() },
        { id: "DM015", name: "Đồ gia dụng", status: "stop", createdAt: Date.now() },
        { id: "DM016", name: "Thiết bị âm thanh", status: "active", createdAt: Date.now() },
        { id: "DM017", name: "Máy ảnh", status: "stop", createdAt: Date.now() },
        { id: "DM018", name: "Dụng cụ thể thao", status: "active", createdAt: Date.now() },
        { id: "DM019", name: "Sách", status: "active", createdAt: Date.now() },
        { id: "DM020", name: "Văn phòng phẩm", status: "active", createdAt: Date.now() },
        { id: "DM021", name: "Đồ chơi trẻ em", status: "active", createdAt: Date.now() },
        { id: "DM022", name: "Phụ kiện máy tính", status: "stop", createdAt: Date.now() },
        { id: "DM023", name: "Thực phẩm chức năng", status: "active", createdAt: Date.now() },
        { id: "DM024", name: "Sữa và các sản phẩm từ sữa", status: "active", createdAt: Date.now() },
        { id: "DM025", name: "Bánh kẹo", status: "stop", createdAt: Date.now() },
        { id: "DM026", name: "Hải sản tươi sống", status: "active", createdAt: Date.now() },
        { id: "DM027", name: "Đồ uống có cồn", status: "stop", createdAt: Date.now() },
        { id: "DM028", name: "Nội thất", status: "active", createdAt: Date.now() },
        { id: "DM029", name: "Chăm sóc thú cưng", status: "active", createdAt: Date.now() },
        { id: "DM030", name: "Linh kiện xe máy", status: "active", createdAt: Date.now() }
    ];

    localStorage.setItem("categories", JSON.stringify(categories));
}

let currentPage = 1;
let perPage = 8;
let currentSort = null;
let currentFilter = "";
let searchKeyword = "";
let editingId = null;
let hasSelectedFilter = false;

const tbody = document.getElementById("categoryTable");
const pagination = document.querySelector(".pagination");
const avatarBtn = document.getElementById("avatarBtn");
const dropdown = document.getElementById("dropdownMenu");

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.onclick = (e) => {
        e.preventDefault();
        customConfirm({
            title: "Đăng xuất",
            message: "Bạn có chắc chắn muốn đăng xuất khỏi hệ thống?",
            onConfirm: () => {
                localStorage.removeItem("user");
                window.location.href = "../pages/login.html";
            }
        });
    };
}

if (avatarBtn && dropdown) {
    // Click vào avatar để toggle (đóng/mở) menu
    avatarBtn.onclick = (e) => {
        e.stopPropagation(); // Ngăn sự kiện click lan ra ngoài làm đóng menu ngay lập tức
        dropdown.classList.toggle("show");
    };

    // Click bất kỳ đâu bên ngoài để đóng menu
    document.addEventListener("click", () => {
        dropdown.classList.remove("show");
    });

    // Ngăn menu bị đóng khi click vào bên trong chính nó
    dropdown.onclick = (e) => {
        e.stopPropagation();
    };
}

// ================= STORAGE =================
function saveLocal() {
    localStorage.setItem("categories", JSON.stringify(categories));
}

// ================= FILTER & RENDER =================
function getFilteredData() {
    let data = [...categories];

    if (searchKeyword) {
        data = data.filter(i => i.name.toLowerCase().includes(searchKeyword.toLowerCase()));
    }
    if (currentFilter && currentFilter !== "all") {
        data = data.filter(i => i.status === currentFilter);
    }
    if (currentSort === "name") {
        data.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (currentSort === "time") {
        data.sort((a, b) => b.createdAt - a.createdAt);
    }
    return data;
}

function renderTable() {
    if (!hasSelectedFilter || currentFilter === "") {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:20px; color: #888;">
            <i class="fas fa-filter"></i> Vui lòng chọn trạng thái để xem dữ liệu
        </td></tr>`;
        pagination.innerHTML = "";
        return;
    }

    let data = getFilteredData();

    let start = (currentPage - 1) * perPage;
    let paginated = data.slice(start, start + perPage);

    if (paginated.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:20px;">Không có dữ liệu</td></tr>`;
    } else {
        tbody.innerHTML = paginated.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>
                    <span class="status ${item.status}">
                        ${item.status === "active" ? "Đang hoạt động" : "Ngừng hoạt động"}
                    </span>
                </td>
                <td class="actions">
                    <img src="../icons/delete.png" onclick="deleteItem('${item.id}')" title="Xóa">
                    <img src="../icons/edit.png" onclick="openEdit('${item.id}')" title="Sửa">
                </td>
            </tr>
        `).join("");
    }
    renderPagination(data.length);
}

// ================= PAGINATION =================
function renderPagination(total) {
    let totalPages = Math.ceil(total / perPage);
    if (totalPages <= 1) { pagination.innerHTML = ""; return; }

    let html = `<button class="page-arrow" ${currentPage === 1 ? "disabled" : ""} onclick="prevPage()">←</button>`;
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="page-btn ${i === currentPage ? "active" : ""}" onclick="changePage(${i})">${i}</button>`;
    }
    html += `<button class="page-arrow" ${currentPage === totalPages ? "disabled" : ""} onclick="nextPage()">→</button>`;
    pagination.innerHTML = html;
}

function changePage(p) {
    currentPage = p;
    renderTable();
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

// ================= VALIDATION (BỎ ALERT) =================
function clearErrors() {
    document.querySelectorAll(".error-text").forEach(el => el.innerText = "");
    document.querySelectorAll(".input").forEach(el => el.classList.remove("error-border"));
}

function setError(id, message) {
    const input = document.getElementById(id);
    const errorSpan = document.getElementById(id + "Error");
    if (input) input.classList.add("error-border");
    if (errorSpan) errorSpan.innerText = message;
}

// ================= SEARCH & SORT =================
// Dùng addEventListener để fix lỗi không nhập được search
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            searchKeyword = this.value.trim();
            currentPage = 1;
            renderTable();
        });
    }
    document.querySelectorAll(".modal-overlay").forEach(m => {
        m.onclick = (e) => {
            if (e.target === m) {
                closeModal();
            }
        };
    });
});

document.getElementById("filterStatus").onchange = function () {
    if (this.value !== "") {
        currentFilter = this.value;
        hasSelectedFilter = true; // Đánh dấu đã bắt đầu chọn
        currentPage = 1;
        renderTable();
    } else {
        // Nếu họ chọn về dòng "Chọn trạng thái" (value trống)
        hasSelectedFilter = false;
        renderTable();
    }
};

function toggleSort(th) {
    document.querySelectorAll("th").forEach(t => t.classList.remove("active"));
    th.classList.add("active");
    currentSort = th.innerText.includes("Tên") ? "name" : "time";
    renderTable();
}

// ================= POPUP & TOAST =================
function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast-success";
    toast.innerHTML = `
        <div class="icon-check">✓</div>
        <div>
            <div style="font-weight: 600;">Thành công</div>
            <div style="font-size: 13px; opacity: 0.8;">${message}</div>
        </div>
        <span style="margin-left: 20px; cursor: pointer; opacity: 0.5;" onclick="this.parentElement.remove()">×</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

function customConfirm({ title, message, type, onConfirm }) {
    const modal = document.getElementById("confirmModal");
    const icon = document.getElementById("confirmIcon");
    const btnOk = document.getElementById("btnConfirmOk");

    document.getElementById("confirmTitle").innerText = title;
    document.getElementById("confirmMessage").innerText = message;

    if (type === 'danger') {
        icon.className = "icon-danger";
        icon.innerHTML = "!";
        btnOk.className = "btn danger";
        btnOk.innerText = "Xóa";
    } else {
        icon.className = "";
        icon.innerHTML = "";
        btnOk.className = "btn primary";
        btnOk.innerText = "Đồng ý";
    }

    modal.style.display = "flex";
    btnOk.onclick = () => {
        onConfirm();
        modal.style.display = "none";
    };
    document.getElementById("btnConfirmCancel").onclick = () => modal.style.display = "none";
}

// ================= CRUD =================
function deleteItem(id) {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let category = categories.find(c => c.id === id);
    if (!category) return;

    if (products.some(p => p.category === category.name)) {
        showToast("Không thể xóa! Danh mục này đang chứa sản phẩm."); // Thay alert bằng toast
        return;
    }

    customConfirm({
        title: "Xác nhận",
        message: `Bạn có chắc chắn muốn xóa danh mục "${category.name}" không?`,
        type: 'danger',
        onConfirm: () => {
            categories = categories.filter(c => c.id !== id);
            saveLocal();
            renderTable();
            showToast("Xóa danh mục thành công");
        }
    });
}

function addCategory() {
    clearErrors();
    let id = document.getElementById("addId").value.trim();
    let name = document.getElementById("addName").value.trim();
    let status = document.querySelector("#addModal input[name='addStatus']:checked");

    let valid = true;
    if (!id) {
        setError("addId", "Mã không được để trống");
        valid = false;
    }
    if (!name) {
        setError("addName", "Tên không được để trống");
        valid = false;
    }
    if (categories.some(c => c.id === id)) {
        setError("addId", "Mã đã tồn tại");
        valid = false;
    }
    if (!status) {
        showToast("Vui lòng chọn trạng thái");
        valid = false;
    }

    if (!valid) return;

    categories.unshift({ id, name, status: status.value, createdAt: Date.now() });
    saveLocal();
    closeModal();
    renderTable();
    showToast("Thêm mới danh mục thành công");

    document.getElementById("addId").value = "";
    document.getElementById("addName").value = "";
}

function openEdit(id) {
    clearErrors();
    editingId = id;
    let item = categories.find(c => c.id === id);
    if (!item) return;

    const editIdInput = document.querySelector("#editModal input[disabled]");
    const editNameInput = document.querySelectorAll("#editModal input[type='text']")[1];

    editIdInput.value = item.id;
    editNameInput.value = item.name;
    // Gán ID cho input tên ở modal edit để dễ validate
    editNameInput.id = "editName";

    document.querySelectorAll("#editModal input[name='editStatus']").forEach(r => {
        r.checked = r.value === item.status;
    });

    openModal('editModal');
}

function saveEdit() {
    clearErrors();
    let item = categories.find(c => c.id === editingId);
    let nameInput = document.getElementById("editName");
    let name = nameInput.value.trim();
    let status = document.querySelector("#editModal input[name='editStatus']:checked")?.value;

    if (!name) { setError("editName", "Tên không được để trống"); return; }

    item.name = name;
    if (status) item.status = status;

    saveLocal();
    closeModal();
    renderTable();
    showToast("Cập nhật danh mục thành công");
}

// ================= MODAL & GLOBAL EVENTS =================
function openModal(modalId) {
    document.getElementById(modalId).style.display = "flex";
    setTimeout(() => {
        const input = document.querySelector(`#${modalId} .input:not([disabled])`);
        if (input) input.focus();
    }, 100);
}

function closeModal() {
    document.querySelectorAll(".modal-overlay").forEach(m => m.style.display = "none");
    clearErrors();
}

document.addEventListener("DOMContentLoaded", () => {
    // Ngăn chặn nổi bọt để gõ được phím Space/Backspace trong input
    document.querySelectorAll('.input').forEach(input => {
        input.addEventListener('keydown', e => e.stopPropagation());
    });

    renderTable();

    // Sidebar & Logout
    document.querySelectorAll(".menu li").forEach(item => {
        item.onclick = () => {
            const page = item.getAttribute("data-page");
            if (page) window.location.href = page;
        };
    });

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.onclick = () => {
            customConfirm({
                title: "Đăng xuất",
                message: "Bạn muốn thoát hệ thống?",
                onConfirm: () => {
                    localStorage.removeItem("user");
                    window.location.href = "../pages/login.html";
                }
            });
        };
    }

    // Modal Footer Buttons
    document.querySelectorAll(".cancel").forEach(btn => btn.onclick = closeModal);
    const btnAddSave = document.querySelector("#addModal .primary");
    if (btnAddSave) btnAddSave.onclick = addCategory;
    const btnEditSave = document.querySelector("#editModal .primary");
    if (btnEditSave) btnEditSave.onclick = saveEdit;
});
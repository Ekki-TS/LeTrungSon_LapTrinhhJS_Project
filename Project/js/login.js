// Lấy danh sách users từ localStorage nếu chưa có thì tạo mảng rỗng
let users = JSON.parse(localStorage.getItem("users")) || [];

// Kiểm tra xem đã có tài khoản admin chưa
const adminExists = users.some(u => u.role === "admin");

// Nếu chưa có admin thì tự động tạo tài khoản admin mặc định
if (!adminExists) {
    users.push({
        email: "admin@gmail.com",
        password: "12345678",
        role: "admin"
    });
    localStorage.setItem("users", JSON.stringify(users));
}

// DOM

// Lấy dữ liệu từ người dùng (email,mk)
const form = document.getElementById("form");
const email = document.getElementById("email");
const password = document.getElementById("password");

// Lấy ptu hiển thị lỗi
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

// Bắt sự kiện submit form
form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Đặt cờ kiểm tra validate true là hợp lệ
    let flag = true;

    resetAll();

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    // Validate email
    if (emailValue === "") {
        showError(email, emailError, "Email không được để trống");
        flag = false;
    } else if (!validateEmail(emailValue)) {
        showError(email, emailError, "Email không đúng định dạng");
        flag = false;
    }

    // validate password
    if (passwordValue === "") {
        showError(password, passwordError, "Mật khẩu không được để trống");
        flag = false;
    } else if (passwordValue.length < 8) {
        showError(password, passwordError, "Mật khẩu tối thiểu 8 ký tự");
        flag = false;
    }

    // Nếu validate sai thì dừng 
    if (!flag) return;

    // Lấy lại danh sách users từ localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Tìm user có email và password trùng khớp trong phần đăng ksy
    let user = users.find(u =>
        u.email.trim() === emailValue &&
        u.password.trim() === passwordValue
    );

    // Nếu không tìm thấy user -> sai tài khoản/mật khẩu
    if (!user) {
        showError(password, passwordError, "Email hoặc mật khẩu không đúng");
        return;
    }

    // Lưu thông tin user đang đăng nhập
    localStorage.setItem("user", JSON.stringify(user));

    // chuyển trang
    if (user.role === "admin") {
        window.location.href = "../pages/category-manager.html";
    } else {
        window.location.href = "../pages/dashboard.html";
    }
});

// Hiển thị lỗi
function showError(input, errorElement, message) {
    errorElement.innerText = message; // Gán nội dung lỗi
    input.parentElement.classList.add("error"); // Thêm class để highlight ô input
}

// Reset lỗi sau khi báo
function resetAll() {
    // Xóa nội dung lỗi
    emailError.innerText = "";
    passwordError.innerText = "";

    // Xóa class error khỏi input
    email.parentElement.classList.remove("error");
    password.parentElement.classList.remove("error");
}

// Regex kiểm tra email hợp lệ
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
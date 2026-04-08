let users = JSON.parse(localStorage.getItem("users")) || [];

// tạo admin mặc định
const adminExists = users.some(u => u.role === "admin");

if (!adminExists) {
    users.push({
        email: "admin@gmail.com",
        password: "12345678",
        role: "admin"
    });
    localStorage.setItem("users", JSON.stringify(users));
}

const form = document.getElementById("form");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const reEnterPassword = document.getElementById("reEnterPassword");
const check = document.getElementById("check");

const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const rePasswordError = document.getElementById("rePasswordError");
const checkError = document.getElementById("checkError");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    resetAll();

    if (firstName.value.trim() === "") {
        showError(firstName, firstNameError, "Họ và tên không được để trống");
        isValid = false;
    }

    if (lastName.value.trim() === "") {
        showError(lastName, lastNameError, "Tên không được để trống");
        isValid = false;
    }

    if (email.value.trim() === "") {
        showError(email, emailError, "Email không được để trống");
        isValid = false;
    } else if (!validateEmail(email.value)) {
        showError(email, emailError, "Email không đúng định dạng");
        isValid = false;
    }

    if (password.value.trim() === "") {
        showError(password, passwordError, "Mật khẩu không được để trống");
        isValid = false;
    } else if (password.value.length < 8) {
        showError(password, passwordError, "Mật khẩu tối thiểu 8 ký tự");
        isValid = false;
    }

    if (reEnterPassword.value.trim() === "") {
        showError(reEnterPassword, rePasswordError, "Xác nhận mật khẩu không được để trống");
        isValid = false;
    } else if (password.value !== reEnterPassword.value) {
        showError(reEnterPassword, rePasswordError, "Mật khẩu không trùng khớp");
        isValid = false;
    }

    if (!check.checked) {
        checkError.innerText = "Bạn phải đồng ý với điều khoản";
        isValid = false;
    }

    if (!isValid) return;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let isExist = users.some(user => user.email === email.value.trim());

    if (isExist) {
        showError(email, emailError, "Email đã tồn tại");
        return;
    }

    const newUser = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        email: email.value.trim(),
        password: password.value,
        role: "user"
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // ✅ redirect ngay (KHÔNG loading, KHÔNG delay)
    window.location.href = "../pages/login.html";
});

// ================= HELPER =================
function showError(input, errorElement, message) {
    errorElement.innerText = message;
    input.parentElement.classList.add("error");
}

function resetAll() {
    firstNameError.innerText = "";
    lastNameError.innerText = "";
    emailError.innerText = "";
    passwordError.innerText = "";
    rePasswordError.innerText = "";
    checkError.innerText = "";

    firstName.parentElement.classList.remove("error");
    lastName.parentElement.classList.remove("error");
    email.parentElement.classList.remove("error");
    password.parentElement.classList.remove("error");
    reEnterPassword.parentElement.classList.remove("error");
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
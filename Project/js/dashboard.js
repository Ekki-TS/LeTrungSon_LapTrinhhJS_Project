const loading = document.getElementById("loading");

if (loading) {
    loading.style.display = "flex";
}

setTimeout(() => {
    if (loading) {
        loading.style.display = "none";
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        window.location.href = "../pages/login.html";
        return;
    }

    const dropdown = document.getElementById("dropdownMenu");
    const logoutBtn = document.getElementById("logoutBtn");
    const userName = document.getElementById("userName");
    const avatarBtn = document.getElementById("avatarBtn");

    // Hiển thị tên user
    if (userName) {
        userName.innerText = user.firstName || user.email;
    }

    // ===============================
    // ✅ DROPDOWN (GIỐNG CODE MẪU)
    // ===============================
    if (avatarBtn && dropdown) {
        avatarBtn.onclick = (e) => {
            e.stopPropagation();
            dropdown.classList.toggle("show");
        };
    }

    // Click ngoài để đóng
    document.onclick = () => {
        dropdown?.classList.remove("show");
    };

    // ===============================
    // ✅ LOGOUT + MODAL ĐẸP (GIỐNG ẢNH)
    // ===============================
    if (logoutBtn) {
        logoutBtn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();

            const overlay = document.createElement("div");
            overlay.style.cssText = `
                position:fixed;
                top:0;
                left:0;
                width:100%;
                height:100%;
                background:rgba(0,0,0,0.5);
                display:flex;
                align-items:center;
                justify-content:center;
                z-index:9999;
            `;

            overlay.innerHTML = `
                <div style="
                    background:#fff;
                    padding:30px 40px;
                    border-radius:16px;
                    text-align:center;
                    min-width:320px;
                    font-family: Arial, sans-serif;
                ">

                    <p style="
                        margin-bottom:25px;
                        font-size:16px;
                        color:#333;
                    ">Bạn có chắc muốn đăng xuất?</p>

                    <div style="display:flex; justify-content:center; gap:12px;">
                        <button id="confirmOk" style="
                            background:#1677ff;
                            color:#fff;
                            border:none;
                            padding:10px 20px;
                            border-radius:8px;
                            cursor:pointer;
                        ">Đồng ý</button>

                        <button id="confirmNo" style="
                            background:#f0f0f0;
                            border:1px solid #ddd;
                            padding:10px 20px;
                            border-radius:8px;
                            cursor:pointer;
                        ">Hủy</button>
                    </div>
                </div>
            `;

            document.body.appendChild(overlay);
            // click ra ngoài modal sẽ đóng
            overlay.addEventListener("click", (e) => {
                if (e.target === overlay) {
                    overlay.remove();
                }
            });

            // Hủy
            document.getElementById("confirmNo").onclick = () => {
                overlay.remove();
            };

            // Đồng ý logout
            document.getElementById("confirmOk").onclick = () => {
                localStorage.removeItem("user");

                // hiệu ứng mờ (nếu có CSS)
                logoutBtn.classList.add("hidden-to-white");

                overlay.remove();

                setTimeout(() => {
                    window.location.href = "../pages/login.html";
                }, 600);
            };
        };
    }

}, 800);
/**
 * Hệ Thống Quản Lý Đăng Nhập & Ghi Nhớ Tài Khoản
 * Student: Nguyễn Hữu Nam
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. KHAI BÁO CÁC PHẦN TỬ DOM ---
    const loginForm = document.querySelector('.login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberCheckbox = document.getElementById('remember');

    // --- 2. TỰ ĐỘNG ĐIỀN (AUTO-FILL) NẾU ĐÃ LƯU TRƯỚC ĐÓ ---
    const savedEmail = localStorage.getItem('rememberedEmail');
    const savedPass = localStorage.getItem('rememberedPass');

    if (savedEmail && savedPass) {
        emailInput.value = savedEmail;      // Điền lại email từ kho lưu trữ
        passwordInput.value = savedPass;    // Điền lại mật khẩu
        rememberCheckbox.checked = true;    // Tự động tích vào ô Ghi nhớ
    }

    // --- 3. KHỞI TẠO VÙNG THÔNG BÁO LỖI CHUNG ---
    const generalError = document.createElement('div');
    generalError.className = 'general-error';
    generalError.style.cssText = 'color: #e74c3c; font-size: 14px; margin-bottom: 15px; text-align: center; display: none; font-weight: 500;';
    // Chèn thông báo vào phía trên khu vực nút bấm/quên mật khẩu
    loginForm.insertBefore(generalError, loginForm.querySelector('.form-utils'));

    // --- 4. XỬ LÝ SỰ KIỆN KHI NHẤN NÚT ĐĂNG NHẬP ---
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Ngăn trang tải lại khi gửi form

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        resetErrors(); // Xóa các thông báo lỗi cũ của lần nhấn trước
        let isValid = true;

        // --- 5. KIỂM TRA ĐỂ TRỐNG (VALIDATE INPUT) ---
        if (!email) {
            showError(emailInput, "Email không được để trống");
            isValid = false;
        }
        if (!password) {
            showError(passwordInput, "Mật khẩu không được để trống");
            isValid = false;
        }
        if (!isValid) return; // Nếu có lỗi để trống thì dừng lại ngay

        // --- 6. KIỂM TRA TÀI KHOẢN TRONG LOCALSTORAGE ---
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userFound = users.find(u => u.email === email); // Tìm user theo email

        // Trường hợp 1: Không tìm thấy email
        if (!userFound) {
            generalError.innerText = "Tài khoản email này không tồn tại trong hệ thống!";
            generalError.style.display = 'block';
            emailInput.style.borderColor = '#e74c3c';
            return;
        }

        // Trường hợp 2: Sai mật khẩu
        if (userFound.password !== password) {
            generalError.innerText = "Mật khẩu bạn nhập không chính xác!";
            generalError.style.display = 'block';
            passwordInput.style.borderColor = '#e74c3c';
            return;
        }

        // --- 7. XỬ LÝ GHI NHỚ TÀI KHOẢN (REMEMBER ME) ---
        if (rememberCheckbox.checked) {
            localStorage.setItem('rememberedEmail', email);    // Lưu email vào máy
            localStorage.setItem('rememberedPass', password); // Lưu mật khẩu vào máy
        } else {
            localStorage.removeItem('rememberedEmail');       // Xóa nếu không chọn tích
            localStorage.removeItem('rememberedPass');
        }

        // --- 8. HOÀN TẤT ĐĂNG NHẬP ---
        alert("Đăng nhập thành công!");
        // Lưu thông tin user hiện tại vào phiên làm việc
        localStorage.setItem('currentUser', JSON.stringify(userFound)); 
        // Chuyển hướng sang trang quản trị
        window.location.href = '../pages/dashboard.html'; 
    });

    // --- CÁC HÀM HỖ TRỢ (HELPER FUNCTIONS) ---

    // Hàm hiển thị thông báo lỗi dưới từng ô input
    function showError(input, message) {
        const group = input.parentElement;
        let errorMsg = group.querySelector('.error-msg');
        
        if (!errorMsg) {
            errorMsg = document.createElement('small');
            errorMsg.className = 'error-msg';
            group.appendChild(errorMsg);
        }
        
        errorMsg.innerText = message;
        errorMsg.style.cssText = 'color: #e74c3c; display: block; margin-top: 5px; font-size: 12px;';
        input.style.borderColor = '#e74c3c';
    }

    // Hàm xóa toàn bộ trạng thái lỗi
    function resetErrors() {
        generalError.style.display = 'none';
        const errorMsgs = document.querySelectorAll('.error-msg');
        errorMsgs.forEach(m => m.style.display = 'none');
        emailInput.style.borderColor = '';
        passwordInput.style.borderColor = '';
    }
});
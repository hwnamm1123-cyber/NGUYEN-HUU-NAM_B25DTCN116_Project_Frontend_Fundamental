/**
 * Quản Lý Đăng Ký - Validate Form
 * Student: Nguyễn Hữu Nam
 */

document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.querySelector('.register-form');

    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // 1. Truy xuất các ô input
        const inputs = registerForm.querySelectorAll('input[type="text"], input[type="email"], input[type="password"]');
        const lastName = inputs[0].value.trim();      // Họ và tên đệm
        const firstName = inputs[1].value.trim();     // Tên
        const email = inputs[2].value.trim();         // Email
        const password = inputs[3].value;             // Mật khẩu
        const confirmPassword = inputs[4].value;      // Xác nhận mật khẩu
        const termsCheckbox = document.getElementById('terms');
        const termsGroup = document.querySelector('.terms-group');
        const termsError = termsGroup.querySelector('.error-msg');

        let isValid = true;

        // Reset tất cả thông báo lỗi cũ
        const errorElements = registerForm.querySelectorAll('.error-msg');
        errorElements.forEach(el => {
            el.innerText = '';
            el.style.display = 'none';
        });

        // --- VALIDATE DỮ LIỆU ---

        // Họ và tên
        if (!lastName) { showError(inputs[0], 'Vui lòng nhập họ đệm'); isValid = false; }
        if (!firstName) { showError(inputs[1], 'Vui lòng nhập tên'); isValid = false; }

        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            showError(inputs[2], 'Email không được để trống');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError(inputs[2], 'Email phải đúng định dạng');
            isValid = false;
        }

        // Mật khẩu (tối thiểu 8 ký tự)
        if (password.length < 8) {
            showError(inputs[3], 'Mật khẩu tối thiểu 8 ký tự');
            isValid = false;
        }

        // Xác nhận mật khẩu
        if (confirmPassword !== password || !confirmPassword) {
            showError(inputs[4], 'Mật khẩu không trùng khớp');
            isValid = false;
        }

        // --- VALIDATE CHECKBOX (Hiện dưới nút tích) ---
        if (!termsCheckbox.checked) {
            const termsGroup = document.querySelector('.terms-group');
            const termsError = termsGroup.querySelector('.error-msg');
            if (termsError) {
                termsError.innerText = 'Bạn phải đồng ý với chính sách và điều khoản để tiếp tục.';
                termsError.style.color = '#e74c3c';
                termsError.style.display = 'block';
                termsError.style.marginTop = '8px'; // Khoảng cách dưới dòng checkbox
            }
            isValid = false;
        }

        // --- XỬ LÝ KHI THÀNH CÔNG ---
        if (isValid) {
            alert('Đăng ký thành công!');
            // Chuyển hướng sang trang đăng nhập
            window.location.href = '../pages/login.html?status=registered';
        }
    });

    // Hàm hiển thị lỗi cho các input thông thường
    function showError(inputElement, message) {
        const parent = inputElement.parentElement;
        const errorDisplay = parent.querySelector('.error-msg');
        if (errorDisplay) {
            errorDisplay.innerText = message;
            errorDisplay.style.color = '#e74c3c';
            errorDisplay.style.display = 'block';
        }
    }
});
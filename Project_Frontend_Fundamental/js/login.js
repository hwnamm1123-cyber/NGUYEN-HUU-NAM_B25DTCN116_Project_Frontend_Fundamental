// localStorage.clear()

document.addEventListener('DOMContentLoaded', () => {
    //ngăn quay lại trang đăng nhập khi đã login
    if (localStorage.getItem('currentUser')){
        window.location.replace('../pages/dashboard.html');
        return;
    }

    const loginForm  = document.querySelector('.login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberCheckbox = document.getElementById('remember');

    //tự động điền 
    const savedEmail = localStorage.getItem('rememberedEmail');
    const savedPass = localStorage.getItem('rememberedPass');
    if (savedEmail && savedPass){
        emailInput.value = savedEmail;
        passwordInput.value = savedPass;
        rememberCheckbox.checked = true;
    }


    //hiển thị thông báo khi chuyển từ trang đăng ký thành công
    const isRegistered = localStorage.getItem('registerSuccess');
    if (isRegistered === 'true'){
        showSuccessToast('Đăng ký thành công! Mời bạn đăng nhặp.');
        localStorage.removeItem('registerSuccess'); //xóa biến cờ khi f5 hoặc load lại 
    }

    //khởi tạp vùng hiển thị lỗi
    const generalError = document.createElement('div');
    generalError.className = 'general-error';
    generalError.style.cssText = 'color: #e74c3c; font-size: 14px; margin-bottom: 15px; text-align: center; display: none;';
    loginForm.insertBefore(generalError, loginForm.querySelector('.form-utils'));


    //xóa lỗi khi người dùng bắt đầu gõ lại
    [emailInput, passwordInput].forEarch(input => {
        input.addEventListener('input', () => {
            input.style.borderColor ='';
            generalError.style.display = 'none';
            const subError = input.parentElement.querySelector('.error-msg');
            if (subError){
                subError.style.display = 'none';
            }
        });
    });

    // sử lí sự kiện submit form
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const password = passwordInput.value;

        resetErrors();

        //kiểm tra bỏ trống
        if (!email || !password){
            if(!email){
                showError(emailInput, "Email không được bỏ trống");
            }
            if(!passwordInput){
                showError(passwordInput, "Mật khẩu không được để trống");
            }

            return;
        }

        //lấy danh sách user từ local lưu từ regi
        const users = JSON.parse(localStorage.getItem('user')) || [];
        const userFound = users.find(u => u.email === email);

        //kiểm tra tài khoản
        if(!userFound){
            generalError.innerText = "Email này chưa được đăng ký!";
            generalError.style.display = 'block';
            return;
        }


        //kiểm tra mật khẩu
        if (userFound.password !== password){
            generalError.innerText = "Mật khẩu không chính xác!";
            generalError.style.display = 'block';
            return;
        }


        //ghi nhớ mật khẩu
        if (rememberCheckbox.checked){
            localStorage.setItem('rememberedEmail', email);
            localStorage.setItem('rememberedPass', password);
        } else {
            localStorage.removeItem('rememberedEmail');
            localStorage.removeItem('rememberedPass');
        }


        //đăng nhập thành công
        //lưu thông tin khi dăng nhập
        localStorage.setItem('currentUser', JSON.stringify(userFound));

        //biến cờ tbao chào mừng đăng nhập 
        localStorage.setItem('registerSuccess', 'true');

        //dùng replace để ngăn việc back ra trang trước
        window.location.replace('../pages/dashboard.html');
    });

    
    // cấc hàm hỗ trợ
    function showError(input, message){
        const group = input.parentElement;
        let errorMsg = group.querySelector('.error-msg') || document.createElement('small');

        errorMsg.className = 'error-msg';
        errorMsg.innerText = message;
        errorMsg.style.cssText = 'color: #e74c3c; display: block; margin-top: 5px;';
        if (!group.querySelector('.error-msg')) group.appendChild(errorMsg);
        input.style.borderColor = '#e74c3c';
    }

    function resetErrors(){
        generalError.style.display = 'none';
        document.querySelectorAll('.error-msg').forEach(m => m.style.display = 'non70[e');
        emailInput.style.borderColor = '';
        passwordInput.style.borderColor = '';
    }

    function showSuccessToast(message){
        const toast = document.getElementById('toast-container');
        if(!toast) return;
        toast.querySelector('.toast-message').innerText = message;
        toast.style.display = 'flex';
        setTimeout(() => { toast.style.display = 'none'; }, 2500);
    }
});
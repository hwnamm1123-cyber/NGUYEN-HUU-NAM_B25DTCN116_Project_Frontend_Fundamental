// localStorage.clear();

document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.querySelector('.register-form');

    //ô đồng ý điều khoản
    const inputs = registerForm.querySelectorAll('input:not([type="checkbox"])');

    //xóa thông báo khi người dùng nhập đúng định dạng
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            const errorDisplay = input.parentElement.querySelector('.error-msg');
                if(errorDisplay){
                    errorDisplay.innerText = '';
                    errorDisplay.style.display = 'none';
                    input.style.borderColor = ''; //sửa lại màu khi nhập đúng
                }
        });
    });

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const lastName = inputs[0].value.trim();
        const firstName = inputs[1].value.trim();
        const email = inputs[2].value.trim();
        const password = inputs[3].value;
        const confirmPassword = inputs[4].value;
        const termsCheckbox = document.getElementById('terms');

        let isValid = true;

        //vld các ô nhâp dl
        if (!lastName){
            showError(inputs[0], 'Vui lòng nhập đầy đủ họ tên đệm');
            isValid = false; 
        }
        if (!firstName){
            showError(inputs[1], 'Vui lòng nhập đầy đủ tên'); 
            isValid = false; 
        }

        const emailRegex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email){
            showError(inputs[2], 'Email không được để trống');
            isValid = false;
        } else if (!emailRegex.test(email)){
            showError(inputs[2], 'Email phải đúng định dạng');
            isValid = false;
        }

        if (password.length < 8){
            showError(inputs[3], 'Mật khẩu tối thiểu 8 ký tự');
            isValid = false;
        }

        if (confirmPassword !== password || !confirmPassword){
            showError(inputs[4], 'Mật khẩu không trùng khớp');
            isValid = false;
        }


        //đồng ý với chính sách
        if (!termsCheckbox.checked){
            const termsGroup = document.querySelector('.terms-group');
            const termsError = termsGroup.querySelector('.error-msg');

            termsError.innerText = 'Bạn phải đồng ý với chính sách!';
            termsError.style.display = 'block';
            isValid = false;
        } 

        //Lưu tài khoản
        if (isValid){
            //lấy danh sách người dùng cũ hoặc tạo mảng mứi
            const users = JSON.parse(localStorage.getItem('users')) || [];
            


            //kiểm tra email tồn tại
            if (users.some(u => u.email === email)){
                showError(inputs[2], 'Email này đã được đăng ký!');
                return;
            }

            //thêm user mới 
            const newUser = {
                fullName: `${lastName} ${firstName}`,
                email: email,
                password: password,
                role: 'user', // Mặc định là user
                status: true
            };

            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));

            //tạo biến cờ gửi thông báo
            localStorage.setItem('registerSuccess1', 'true'); //lưu tín hiệu sử dụng khi vào trang web sau nếu true sẽ hiện thông báo đăng ký thành công
            window.location.href = '../pages/login.html';
        }
    });


    // các hàm hỗ trợ hiển thị tbao và lỗi
    function showError(inputElement, message){
        const  parent = inputElement.parentElement;
        const errorDisplay = parent.querySelector('.error-msg');

        //thêm css
        if(errorDisplay){
            errorDisplay.innerText = message;
            errorDisplay.style.color = '#e74c3c';
            errorDisplay.style.display = 'block';
            inputElement.style.borderColor = '#e74c3c';
        }
    }

    function showSuccessToast(message){
        const toast = document.getElementById('toast-container');
        if (!toast){
            return;
        }
        
        toast.querySelector('.toast-message').innerText = message;
        toast.style.display = 'flex';
        setTimeout(() => { toast.style.display = 'none'; }, 2500); //chỉnh thười gian xuất hiện
    }
});
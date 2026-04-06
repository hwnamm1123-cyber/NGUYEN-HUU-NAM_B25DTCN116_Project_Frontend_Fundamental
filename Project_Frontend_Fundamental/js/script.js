document.addEventListener('DOMContentLoaded', () => {
    const avatarTrigger = document.getElementById('avatarTrigger');
    const loginMenu = document.getElementById('loginMenu');
    const btnLogin = document.getElementById('btnLogin');
    
    //click avt để đăng nhập
    avatarTrigger.addEventListener('click', (e) => {
        e.stopPropagation(); //ngăn sự kiện nổi bọt
        loginMenu.classList.toggle('show');
    });

    //click ra ngoài menu thì tự động thoát menu
    document.addEventListener('click', () => {
        loginMenu.classList.remove('show');
    });

    //xử lí logic đăng nhập login
    btnLogin.addEventListener('click', (e) => {
        e.preventDefault(); //ngăn load lại tang
        window.location.href = '../pages/login.html';
    });
});
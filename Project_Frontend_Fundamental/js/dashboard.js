// localStorage.clear()

document.addEventListener('DOMContentLoaded', () => {
    window.onload = () => {
        if (!JSON.parse(localStorage.getItem("currentUser"))) {
            window.location.replace('../pages/login.html');
        }
    }
    //xử lí phần avt
    const avatarTrigger = document.getElementById('avatarTrigger');
    const logoutMenu = document.getElementById('logoutMenu');


    const modalLogout = document.getElementById('modalLogout');
    const btnHuyLogout = document.getElementById('btnHuyLogout');
    const btnXacNhanLogout = document.getElementById('btnXacNhanLogout');
    const btnLogout = document.getElementById('btnLogout'); // Nút trong menu avata


    //click avt để mở menu logout
    avatarTrigger.addEventListener('click', (e) => {
        e.stopPropagation(); //ngăn sự kiện nổi bọt để không kích hoạt sự kiện click của document
        logoutMenu.classList.toggle('show');
    });

    //hiển thị tbao đăng nhập thành công
    const isRegistered = localStorage.getItem('registerSuccess');
    if (isRegistered === 'true') {
        showSuccessToast("Chào mừng bạn trở lại!");

        // xóa tín hiệu để f5 không hiển thị lại
        localStorage.removeItem('registerSuccess');
    }

    //đóng menu khi click ra ngoài
    document.addEventListener('click', (e) => {
        logoutMenu.classList.remove('show');
    });

    //xử lí đăng xuất
    // 1. Khi nhấn nút Đăng xuất từ menu Avatar
    btnLogout.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation(); // Ngăn sự kiện click document làm đóng modal
        modalLogout.style.display = 'flex'; // Hiện modal xác nhận
    });

    // 2. Khi nhấn nút "Hủy" trong Modal
    btnHuyLogout.addEventListener('click', () => {
        modalLogout.style.display = 'none'; // Đóng modal
    });

    // 3. Khi nhấn nút "Đăng xuất" (Xác nhận cuối cùng)
    btnXacNhanLogout.addEventListener('click', () => {
        // Xóa phiên làm việc
        localStorage.removeItem('currentUser');
        
        // Chuyển hướng triệt để
        window.location.replace('../pages/login.html');
    });

    // 4. (Tùy chọn) Đóng modal khi click ra ngoài vùng xám
    window.addEventListener('click', (e) => {
        if (e.target === modalLogout) {
            modalLogout.style.display = 'none';
        }
    });

    //hàm hiển thị thông báo
    function showSuccessToast(message) {
        const toast = document.getElementById('toast-container');
        if (!toast) return;
        toast.querySelector('.toast-message').innerText = message;
        toast.style.display = 'flex';
        setTimeout(() => { toast.style.display = 'none'; }, 2500);
    }
});
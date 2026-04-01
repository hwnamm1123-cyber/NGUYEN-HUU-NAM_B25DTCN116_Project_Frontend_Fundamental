/**
 * Quản lý Dashboard & Đăng xuất
 * Student: Nguyễn Hữu Nam
 */

document.addEventListener('DOMContentLoaded', () => {
    const avatarTrigger = document.getElementById('avatarTrigger');
    const logoutMenu = document.getElementById('logoutMenu');
    const btnLogout = document.getElementById('btnLogout');

    // 1. Click vào Avatar để bật/tắt Menu Log out
    avatarTrigger.addEventListener('click', (e) => {
        e.stopPropagation(); // Ngăn sự kiện nổi bọt
        logoutMenu.classList.toggle('show');
    });

    // 2. Click ra ngoài vùng avatar thì tự động đóng menu
    document.addEventListener('click', () => {
        logoutMenu.classList.remove('show');
    });

    // 3. Xử lý logic Đăng xuất
    btnLogout.addEventListener('click', (e) => {
        e.preventDefault();
        
        const confirmLogout = confirm("Bạn có chắc chắn muốn đăng xuất không?");
        if (confirmLogout) {
            // Xóa thông tin người dùng hiện tại (nhưng giữ lại rememberedEmail nếu có)
            localStorage.removeItem('currentUser');
            
            // Chuyển hướng về trang đăng nhập kèm thông báo
            window.location.href = '../pages/login.html';
        }
    });
});
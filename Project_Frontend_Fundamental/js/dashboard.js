
document.addEventListener('DOMContentLoaded', () => {
    // --- BƯỚC 0: KIỂM TRA QUYỀN TRUY CẬP (AUTH GUARD) ---
    // Kiểm tra xem có user nào đang đăng nhập không
    const currentUser = localStorage.getItem('currentUser');
    
    if (!currentUser) {
        // Nếu chưa đăng nhập, dùng .replace để đẩy về trang login
        // .replace sẽ ghi đè trang này trong lịch sử, khiến user không thể Back lại Dashboard
        window.location.replace('../pages/login.html'); 
        return; // Dừng chạy các code phía dưới
    }

    // --- BƯỚC 1: CHẶN QUAY LẠI TRANG CŨ (BACK BUTTON) ---
    // Tạo một trạng thái ảo trong lịch sử trình duyệt
    history.pushState(null, null, location.href); 
    
    // Mỗi khi người dùng nhấn nút "Back", ta lại đẩy họ tiến về phía trước 1 bước
    window.onpopstate = function () {
        history.go(1);
    };

    // --- 2. XỬ LÝ GIAO DIỆN AVATAR ---
    const avatarTrigger = document.getElementById('avatarTrigger');
    const logoutMenu = document.getElementById('logoutMenu');
    const btnLogout = document.getElementById('btnLogout');

    // Click vào Avatar để bật/tắt Menu Log out
    avatarTrigger.addEventListener('click', (e) => {
        e.stopPropagation(); // Ngăn sự kiện nổi bọt để không kích hoạt sự kiện click của document
        logoutMenu.classList.toggle('show');
    });

    // --- 3. HIỂN THỊ THÔNG BÁO ĐĂNG NHẬP THÀNH CÔNG ---
    const isRegistered = localStorage.getItem('registerSuccess');
    if (isRegistered === 'true') {
        showSuccessToast("Chào mừng bạn quay trở lại!");
        // Xóa ngay tín hiệu để F5 trang không hiện lại thông báo
        localStorage.removeItem('registerSuccess');
    }

    // --- 4. ĐÓNG MENU KHI CLICK RA NGOÀI ---
    document.addEventListener('click', () => {
        logoutMenu.classList.remove('show');
    });

    // --- 5. XỬ LÝ ĐĂNG XUẤT (LOGOUT) ---
    btnLogout.addEventListener('click', (e) => {
        e.preventDefault();
        
        const confirmLogout = confirm("Bạn có chắc chắn muốn đăng xuất không?");
        if (confirmLogout) {
            // Xóa phiên làm việc hiện tại
            localStorage.removeItem('currentUser');
            
            // Dùng .replace để trang Dashboard biến mất hoàn toàn khỏi lịch sử trình duyệt
            // Giúp ngăn chặn việc đăng xuất xong vẫn nhấn Back vào lại được giao diện cũ
            window.location.replace('../pages/login.html');
        }
    });

    // --- 6. HÀM HIỂN THỊ THÔNG BÁO (TOAST) ---
    function showSuccessToast(message) {
        const toast = document.getElementById('toast-container');
        if(!toast) return;
        toast.querySelector('.toast-message').innerText = message;
        toast.style.display = 'flex';
        setTimeout(() => { toast.style.display = 'none'; }, 2500);
    }
});
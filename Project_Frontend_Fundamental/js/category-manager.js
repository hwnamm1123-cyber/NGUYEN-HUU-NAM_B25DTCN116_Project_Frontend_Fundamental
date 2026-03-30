// Lấy các phần tử
const btnAdd = document.querySelector('.btn-add'); // Nút "Thêm mới danh mục" chính
const modal = document.getElementById('modalAdd');
const btnCancel = document.getElementById('btnCancel');
const btnCloseIcon = document.getElementById('btnCloseIcon');

// Mở modal
btnAdd.addEventListener('click', () => {
    modal.classList.add('active');
});

// Đóng modal (nút Hủy)
btnCancel.addEventListener('click', () => {
    modal.classList.remove('active');
});

// Đóng modal (dấu x)
btnCloseIcon.addEventListener('click', () => {
    modal.classList.remove('active');
});

// Đóng khi click ra ngoài vùng trắng của Modal
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});


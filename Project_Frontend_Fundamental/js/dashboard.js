// Lấy các phần tử
const btnAddProduct = document.querySelector('.btn-add'); // Nút "Thêm mới sản phẩm"
const productModal = document.getElementById('productModal');
const btnCloseX = document.getElementById('closeModal');
const btnCancel = document.getElementById('btnCancelProduct');

// Hàm mở Modal
btnAddProduct.addEventListener('click', () => {
    productModal.classList.add('active');
});

// Hàm đóng Modal (Dùng cho cả nút X và nút Hủy)
const closeModal = () => {
    productModal.classList.remove('active');
};

btnCloseX.addEventListener('click', closeModal);
btnCancel.addEventListener('click', closeModal);

// Đóng khi click ra ngoài vùng trắng của Modal
window.addEventListener('click', (e) => {
    if (e.target === productModal) {
        closeModal();
    }
});
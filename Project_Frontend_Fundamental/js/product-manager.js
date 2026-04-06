// localStorage.clear()

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. KHỞI TẠO DỮ LIỆU BAN ĐẦU ---
    // Lấy dữ liệu từ LocalStorage, nếu chưa có thì dùng mảng mẫu mặc định
    let products = JSON.parse(localStorage.getItem('products')) || [
        { id: 'SP001', name: 'Iphone 12 Pro', category: 'Điện thoại', price: 12000000, stock: 10, discount: 0, status: true, image: '', description: '' },
        { id: 'SP002', name: 'Samsung Galaxy X20', category: 'Điện thoại', price: 21000000, stock: 100, discount: 5, status: false, image: '', description: '' },
        { id: 'SP003', name: 'Phone 8 Plus', category: 'Điện thoại', price: 5000000, stock: 10, discount: 0, status: true, image: '', description: '' },
        { id: 'SP004', name: 'Iphone 14 Pro max', category: 'Điện thoại', price: 25000000, stock: 20, discount: 2, status: false, image: '', description: '' },
        { id: 'SP005', name: 'Oppo X3', category: 'Điện thoại', price: 2000000, stock: 10, discount: 5, status: false, image: '', description: '' },
        { id: 'SP006', name: 'Iphone 16', category: 'Điện thoại', price: 20000000, stock: 20, discount: 3, status: false, image: '', description: '' },
        { id: 'SP007', name: 'Iphone 7 Plus', category: 'Điện thoại', price: 4000000, stock: 10, discount: 4, status: true, image: '', description: '' },
        { id: 'SP008', name: 'Samsung S20 Ultra', category: 'Điện thoại', price: 30000000, stock: 15, discount: 2, status: false, image: '', description: '' }
    ];

    // Biến tạm để lưu ID khi đang thực hiện Sửa hoặc Xóa
    let editId = null; 
    let idDelete = null;

    // --- 2. TRUY XUẤT CÁC THÀNH PHẦN GIAO DIỆN (DOM) ---
    const productTableBody = document.getElementById('list-products'); // Thân bảng hiển thị SP
    const modal            = document.getElementById('productModal');  // Cửa sổ Thêm/Sửa
    const modalTitle       = modal.querySelector('h2');               // Tiêu đề Modal
    const btnSubmit        = modal.querySelector('.btn-submit');      // Nút Lưu/Thêm
    const btnAddProduct    = document.querySelector('.btn-add');      // Nút mở Modal thêm mới
    const searchInput      = document.querySelector('.search-box input'); // Ô tìm kiếm
    const statusFilter     = document.getElementById('statusFilter');     // Thanh lọc trạng thái (MỚI)
    
    // Modal xác nhận xóa
    const modalConfirm     = document.querySelector('.modal-confirm-overlay');
    const btnHuyXoa        = modalConfirm.querySelector('.btn-huy');
    const btnXacNhanXoa    = modalConfirm.querySelector('.btn-xoa');

    // Các ô nhập liệu trong Form
    const idInp       = modal.querySelector('input[placeholder="Nhập mã sản phẩm"]');
    const nameInp     = modal.querySelector('input[placeholder="Nhập tên sản phẩm"]');
    const categoryInp = modal.querySelector('select');
    const priceInp    = modal.querySelector('input[placeholder="10.000.000"]');
    const stockInp    = modal.querySelector('input[type="number"]');
    const discountInp = modal.querySelectorAll('input[type="number"]')[1];
    const imageInp    = modal.querySelector('input[value*="http"]');
    const descInp     = modal.querySelector('textarea');
    const statusRadios = modal.querySelectorAll('input[name="p-status"]');

    // --- 3. HÀM HIỂN THỊ (RENDER) CẬP NHẬT LOGIC LỌC ---
    function renderProducts() {
        const query = searchInput.value.toLowerCase().trim(); // Lấy chữ đang tìm kiếm
        const filterStatus = statusFilter ? statusFilter.value : 'all'; // Lấy trạng thái đang lọc

        // Lọc dữ liệu dựa trên cả Tìm kiếm và Trạng thái
        const filteredData = products.filter(p => {
            const matchName = p.name.toLowerCase().includes(query);
            let matchStatus = true;
            if (filterStatus === 'active') matchStatus = p.status === true;
            if (filterStatus === 'inactive') matchStatus = p.status === false;
            
            return matchName && matchStatus;
        });

        productTableBody.innerHTML = ''; // Xóa trắng bảng cũ trước khi vẽ lại
        filteredData.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><b>${item.id}</b></td>
                <td><strong>${item.name}</strong></td>
                <td><strong>${Number(item.price).toLocaleString()} đ</strong></td>
                <td><strong>${item.stock}</strong></td>
                <td><strong>${item.discount}%</strong></td>
                <td>
                    <span class="status-badge ${item.status ? 'active' : 'inactive'}">
                        ● ${item.status ? 'Đang hoạt động' : 'Ngừng hoạt động'}
                    </span>
                </td>
                <td class="action-icons">
                    <i onclick="prepareDelete('${item.id}', '${item.name}')">
                        <img src="../assets/icons/ThungRac.png" width="25px" style="cursor:pointer">
                    </i>
                    <i onclick="openEditModal('${item.id}')">
                        <img src="../assets/icons/ButChi.png" width="25px" style="cursor:pointer">
                    </i>
                </td>
            `;
            productTableBody.appendChild(tr);
        });
    }

    // --- 4. QUẢN LÝ MODAL (MỞ/ĐÓNG/RESET) ---
    const openModal = () => { modal.style.display = 'flex'; };
    
    const closeModal = () => { 
        modal.style.display = 'none'; 
        resetModalErrors(); // Xóa vết đỏ thông báo lỗi
        clearForm();        // Xóa trắng dữ liệu ô nhập
        idInp.disabled = false; // Mở khóa ID cho lần thêm sau
        editId = null; 
    };

    // --- 5. LOGIC THÊM & SỬA ---
    btnAddProduct.onclick = () => {
        editId = null; // Chắc chắn là đang thêm mới
        modalTitle.innerText = "Thêm mới sản phẩm";
        btnSubmit.innerText = "Thêm";
        openModal();
    };

    // Hàm mở modal sửa (được gắn vào window để gọi từ HTML)
    window.openEditModal = (id) => {
        editId = id; 
        const p = products.find(p => p.id === id); // Tìm SP trong mảng
        if (!p) return;

        modalTitle.innerText = "Cập nhật sản phẩm";
        btnSubmit.innerText = "Lưu thay đổi";
        
        // Đổ dữ liệu cũ vào các ô Input
        idInp.value = p.id;
        idInp.disabled = true; // Không cho sửa ID
        nameInp.value = p.name;
        categoryInp.value = p.category || "Điện thoại";
        priceInp.value = p.price;
        stockInp.value = p.stock;
        discountInp.value = p.discount || 0;
        imageInp.value = p.image || "";
        descInp.value = p.description || "";
        p.status ? statusRadios[0].checked = true : statusRadios[1].checked = true;

        openModal();
    };

    // Khi nhấn nút XÁC NHẬN trong Modal Thêm/Sửa
    btnSubmit.onclick = () => {
        resetModalErrors();
        let isValid = true;
        // Kiểm tra trống
        if (!idInp.value.trim()) { showError(idInp, "Mã không được trống"); isValid = false; }
        if (!nameInp.value.trim()) { showError(nameInp, "Tên không được trống"); isValid = false; }

        if (isValid) {
            const productData = {
                id: idInp.value.trim(),
                name: nameInp.value.trim(),
                category: categoryInp.value,
                price: Number(priceInp.value),
                stock: Number(stockInp.value),
                discount: Number(discountInp.value),
                status: statusRadios[0].checked, // true nếu chọn nút 1
                image: imageInp.value,
                description: descInp.value
            };

            if (editId) {
                // Logic Cập nhật
                const index = products.findIndex(p => p.id === editId);
                products[index] = productData;
                showSuccessToast("Cập nhật thành công!");
            } else {
                // Logic Thêm mới (Kiểm tra trùng ID)
                if(products.some(p => p.id === productData.id)) {
                    showError(idInp, "Mã sản phẩm đã tồn tại!");
                    return;
                }
                products.push(productData);
                showSuccessToast("Thêm mới thành công!");
            }

            saveData(); // Lưu vào LocalStorage
            renderProducts(); // Vẽ lại bảng
            closeModal();
        }
    };

    // --- 6. LOGIC XÓA ---
    window.prepareDelete = (id, name) => {
        idDelete = id;
        const nameStrong = modalConfirm.querySelector('strong');
        if (nameStrong) nameStrong.innerText = name;
        modalConfirm.style.display = 'flex';
    };

    btnXacNhanXoa.onclick = () => {
        if (idDelete) {
            products = products.filter(p => p.id !== idDelete); // Lọc bỏ SP cần xóa
            saveData();
            modalConfirm.style.display = 'none';
            renderProducts();
            showSuccessToast("Xóa thành công!");
            idDelete = null;
        }
    };

    // --- 7. CÁC HÀM TIỆN ÍCH (HELPERS) ---
    function saveData() {
        localStorage.setItem('products', JSON.stringify(products));
    }

    function showError(input, message) {
        input.style.borderColor = 'red';
        const err = document.createElement('small');
        err.className = 'error-text';
        err.innerText = message;
        input.closest('.form-group').appendChild(err); // Chèn lỗi vào cha của input
    }

    function resetModalErrors() {
        modal.querySelectorAll('.error-text').forEach(el => el.remove());
        modal.querySelectorAll('input').forEach(el => el.style.borderColor = '');
    }

    function clearForm() {
        modal.querySelectorAll('input:not([type="radio"]), textarea').forEach(el => el.value = '');
    }

    function showSuccessToast(msg) {
        const toast = document.getElementById('toast-container');
        if(!toast) return;
        toast.querySelector('.toast-message').innerText = msg;
        toast.style.display = 'flex';
        setTimeout(() => { toast.style.display = 'none'; }, 2000);
    }

    // --- 8. GÁN SỰ KIỆN LẮNG NGHE (LISTENERS) ---
    searchInput.addEventListener('input', renderProducts); // Tìm kiếm khi gõ
    statusFilter?.addEventListener('change', renderProducts); // Lọc khi chọn trạng thái
    document.getElementById('closeModal').onclick = closeModal;
    document.getElementById('btnCancelProduct').onclick = closeModal;
    btnHuyXoa.onclick = () => { modalConfirm.style.display = 'none'; idDelete = null; };

    // Chạy render lần đầu khi vào trang
    renderProducts();
});
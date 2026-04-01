/**
 * Quản lý Danh mục - Ecommerce System
 * Student: Nguyễn Hữu Nam - B25DTCN116
 * Chức năng: CRUD, Search, Filter Status, LocalStorage
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. KHỞI TẠO DỮ LIỆU ---
    // Lấy dữ liệu từ LocalStorage hoặc dùng mảng mặc định nếu trống
    let categories = JSON.parse(localStorage.getItem('categories')) || [
        { id: 'DM001', name: 'Quần áo', status: true },
        { id: 'DM002', name: 'Kính mắt', status: false },
        { id: 'DM003', name: 'Giày dép', status: true },
        { id: 'DM004', name: 'Thời trang nam', status: false },
        { id: 'DM005', name: 'Thời trang nữ', status: false },
        { id: 'DM006', name: 'Hoa quả', status: false },
        { id: 'DM007', name: 'Rau', status: true },
        { id: 'DM008', name: 'Điện thoại', status: false }
    ];

    let editId = null; // Biến tạm để biết đang thêm mới hay đang sửa

    // DOM Elements
    const tableBody = document.querySelector('.data-table tbody');
    const modal = document.getElementById('modalAdd');
    const modalTitle = modal.querySelector('h2');
    const btnSubmit = modal.querySelector('.btn-submit');
    const btnAddCategory = document.querySelector('.btn-add');
    
    // Elements cho Search & Filter
    const searchInput = document.querySelector('.search-box input');
    const statusFilter = document.querySelector('.status-select');

    // Input trong Modal
    const idInp = modal.querySelector('input[placeholder="Nhập mã danh mục"]');
    const nameInp = modal.querySelector('input[placeholder="Nhập tên danh mục"]');
    const radioStatus = modal.querySelectorAll('input[name="status"]');

    // --- 2. HÀM HIỂN THỊ (RENDER) CÓ KÈM BỘ LỌC ---
    function renderCategories() {
        const searchText = searchInput.value.toLowerCase().trim();
        const filterVal = statusFilter.value; // "Đang hoạt động", "Ngừng hoạt động", hoặc "Tất cả"

        // Logic lọc kết hợp
        const filteredData = categories.filter(c => {
            const matchName = c.name.toLowerCase().includes(searchText);
            let matchStatus = true;
            
            if (filterVal === "Đang hoạt động") matchStatus = (c.status === true);
            else if (filterVal === "Ngừng hoạt động") matchStatus = (c.status === false);
            
            return matchName && matchStatus;
        });

        tableBody.innerHTML = '';
        filteredData.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><b>${item.id}</b></td>
                <td><strong>${item.name}</strong></td>
                <td>
                    <span class="status ${item.status ? 'active' : 'inactive'}">
                        ● ${item.status ? 'Đang hoạt động' : 'Ngừng hoạt động'}
                    </span>
                </td>
                <td class="actions">
                    <i onclick="deleteCategory('${item.id}')"><img src="../assets/icons/ThungRac.png" width="25px" style="cursor:pointer"></i>
                    <i onclick="openEditCategory('${item.id}')"><img src="../assets/icons/ButChi.png" width="25px" style="cursor:pointer"></i>
                </td>
            `;
            tableBody.appendChild(tr);
        });
    }

    // --- 3. XỬ LÝ SỰ KIỆN TÌM KIẾM & LỌC ---
    searchInput.addEventListener('input', renderCategories);
    statusFilter.addEventListener('change', renderCategories);

    // --- 4. XỬ LÝ MODAL (MỞ/ĐÓNG) ---
    btnAddCategory.onclick = () => {
        editId = null;
        modalTitle.innerText = "Thêm mới danh mục";
        btnSubmit.innerText = "Thêm";
        idInp.disabled = false;
        clearForm();
        modal.style.display = 'flex';
    };

    window.openEditCategory = (id) => {
        editId = id;
        const category = categories.find(c => c.id === id);
        if (!category) return;

        modalTitle.innerText = "Cập nhật danh mục";
        btnSubmit.innerText = "Lưu thay đổi";
        idInp.value = category.id;
        idInp.disabled = true; // Không cho sửa mã khi đang cập nhật
        nameInp.value = category.name;
        
        // Đổ trạng thái vào radio
        if (category.status) radioStatus[0].checked = true;
        else radioStatus[1].checked = true;

        modal.style.display = 'flex';
    };

    const closeModal = () => {
        modal.style.display = 'none';
        resetErrors();
    };

    document.getElementById('btnCloseIcon').onclick = closeModal;
    document.getElementById('btnCancel').onclick = closeModal;

    // --- 5. LƯU DỮ LIỆU (THÊM HOẶC SỬA) ---
    btnSubmit.onclick = () => {
        resetErrors();
        let isValid = true;

        // Validate
        if (!idInp.value.trim()) { showError(idInp, "Mã không được để trống"); isValid = false; }
        if (!nameInp.value.trim()) { showError(nameInp, "Tên không được để trống"); isValid = false; }

        if (isValid) {
            const currentStatus = radioStatus[0].checked; // True nếu là "Đang hoạt động"
            const categoryData = {
                id: idInp.value.trim(),
                name: nameInp.value.trim(),
                status: currentStatus
            };

            if (editId) {
                // Chế độ Sửa
                const index = categories.findIndex(c => c.id === editId);
                categories[index] = categoryData;
                alert("Cập nhật thành công!");
            } else {
                // Chế độ Thêm mới
                if (categories.some(c => c.id === categoryData.id)) {
                    showError(idInp, "Mã danh mục đã tồn tại!");
                    return;
                }
                categories.push(categoryData);
                alert("Thêm mới thành công!");
            }

            localStorage.setItem('categories', JSON.stringify(categories));
            renderCategories(); // Cập nhật lại bảng
            closeModal();
        }
    };

    // --- CÁC HÀM PHỤ TRỢ ---
    function showError(input, msg) {
        input.style.borderColor = '#ff4d4f';
        const err = document.createElement('small');
        err.className = 'err-msg';
        err.innerText = msg;
        err.style.color = '#ff4d4f';
        err.style.fontSize = '12px';
        input.parentNode.appendChild(err);
    }

    function resetErrors() {
        modal.querySelectorAll('.err-msg').forEach(el => el.remove());
        modal.querySelectorAll('input').forEach(el => el.style.borderColor = '#ddd');
    }

    function clearForm() {
        idInp.value = '';
        nameInp.value = '';
        radioStatus[0].checked = true;
    }

    // Hiển thị dữ liệu lần đầu
    renderCategories();
});

// --- 6. XỬ LÝ XÓA (GLOBAL) ---
window.deleteCategory = (id) => {
    if (confirm(`Bạn có chắc chắn muốn xóa danh mục ${id}?`)) {
        let categories = JSON.parse(localStorage.getItem('categories')) || [];
        categories = categories.filter(c => c.id !== id);
        localStorage.setItem('categories', JSON.stringify(categories));
        // Load lại trang để cập nhật giao diện nhanh nhất
        location.reload();
    }
};
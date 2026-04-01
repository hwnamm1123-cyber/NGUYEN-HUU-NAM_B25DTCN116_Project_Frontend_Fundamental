/**
 * Quản lý Sản phẩm - Ecommerce System
 * Student: Nguyễn Hữu Nam - B25DTCN116
 * Chức năng: CRUD Sản phẩm, Validate, LocalStorage, Edit Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. KHỞI TẠO DỮ LIỆU ---
    let products = JSON.parse(localStorage.getItem('products')) || [
        { id: 'SP001', name: 'Iphone 12 Pro', category: 'Điện thoại', price: 12000000, stock: 10, discount: 0, status: true, image: '', description: '' },
        { id: 'SP002', name: 'Samsung Galaxy X20', category: 'Điện thoại', price: 21000000, stock: 100, discount: 5, status: false, image: '', description: '' }
    ];

    let editId = null; // Biến dùng để đánh dấu đang ở chế độ Sửa sản phẩm nào

    // DOM Elements
    const productTableBody = document.querySelector('.product-table tbody');
    const modal = document.getElementById('productModal');
    const modalTitle = modal.querySelector('h2');
    const btnSubmit = modal.querySelector('.btn-submit');
    const btnAddProduct = document.querySelector('.btn-add');
    const searchInput = document.querySelector('.search-box input');

    // Các Input trong Form
    const idInp = modal.querySelector('input[placeholder="Nhập mã sản phẩm"]');
    const nameInp = modal.querySelector('input[placeholder="Nhập tên sản phẩm"]');
    const categoryInp = modal.querySelector('select');
    const priceInp = modal.querySelector('input[placeholder="10.000.000"]');
    const stockInp = modal.querySelector('input[type="number"]');
    const discountInp = modal.querySelectorAll('input[type="number"]')[1]; // Ô input số lượng thứ 2
    const imageInp = modal.querySelector('input[value*="http"]');
    const descInp = modal.querySelector('textarea');

    // --- 2. HÀM HIỂN THỊ (RENDER) ---
    function renderProducts(data) {
        productTableBody.innerHTML = '';
        data.forEach(item => {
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
                    <i onclick="deleteProduct('${item.id}')"><img src="../assets/icons/ThungRac.png" width="25px" style="cursor:pointer"></i>
                    <i onclick="openEditModal('${item.id}')"><img src="../assets/icons/ButChi.png" width="25px" style="cursor:pointer"></i>
                </td>
            `;
            productTableBody.appendChild(tr);
        });
    }

    // --- 3. XỬ LÝ MODAL ---
    btnAddProduct.onclick = () => {
        editId = null; // Reset về chế độ Thêm mới
        modalTitle.innerText = "Thêm mới sản phẩm";
        btnSubmit.innerText = "Thêm";
        idInp.disabled = false; // Cho phép nhập mã khi thêm mới
        clearForm();
        openModal();
    };

    window.openEditModal = (id) => {
        editId = id; // Đánh dấu ID đang sửa
        const product = products.find(p => p.id === id);
        if (!product) return;

        // Đổ dữ liệu cũ vào form
        modalTitle.innerText = "Cập nhật sản phẩm";
        btnSubmit.innerText = "Lưu thay đổi";
        idInp.value = product.id;
        idInp.disabled = true; // Không cho sửa Mã sản phẩm (Primary Key)
        nameInp.value = product.name;
        categoryInp.value = product.category || "Điện thoại";
        priceInp.value = product.price;
        stockInp.value = product.stock;
        discountInp.value = product.discount || 0;
        imageInp.value = product.image || "";
        descInp.value = product.description || "";

        // Trạng thái radio
        const radioActive = modal.querySelector('input[name="p-status"]:first-child');
        const radioInactive = modal.querySelector('input[name="p-status"]:last-child');
        product.status ? radioActive.checked = true : radioInactive.checked = true;

        openModal();
    };

    const openModal = () => { modal.style.display = 'flex'; modal.classList.add('active'); };
    const closeModal = () => { modal.style.display = 'none'; resetModalErrors(); };

    document.getElementById('closeModal').onclick = closeModal;
    document.getElementById('btnCancelProduct').onclick = closeModal;

    // --- 4. LƯU DỮ LIỆU (ADD HOẶC EDIT) ---
    btnSubmit.onclick = () => {
        resetModalErrors();
        let isValid = true;

        // Validate cơ bản (Nam có thể thêm validate cho Email/Pass theo ảnh mẫu nếu cần)
        if (!idInp.value.trim()) { showError(idInp, "Mã không được để trống"); isValid = false; }
        if (!nameInp.value.trim()) { showError(nameInp, "Tên không được để trống"); isValid = false; }

        if (isValid) {
            const statusVal = modal.querySelector('input[name="p-status"]:checked').parentElement.innerText.includes("Đang hoạt động");
            
            const productData = {
                id: idInp.value.trim(),
                name: nameInp.value.trim(),
                category: categoryInp.value,
                price: Number(priceInp.value),
                stock: Number(stockInp.value),
                discount: Number(discountInp.value),
                status: statusVal,
                image: imageInp.value,
                description: descInp.value
            };

            if (editId) {
                // Chế độ CẬP NHẬT
                const index = products.findIndex(p => p.id === editId);
                products[index] = productData;
                alert("Cập nhật sản phẩm thành công!");
            } else {
                // Chế độ THÊM MỚI
                if(products.some(p => p.id === productData.id)) {
                    showError(idInp, "Mã sản phẩm đã tồn tại!");
                    return;
                }
                products.push(productData);
                alert("Thêm mới thành công!");
            }

            localStorage.setItem('products', JSON.stringify(products));
            renderProducts(products);
            closeModal();
        }
    };

    // --- 5. TÌM KIẾM ---
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(query));
        renderProducts(filtered);
    });

    // HELPERS
    function showError(input, message) {
        input.style.borderColor = 'red';
        const err = document.createElement('small');
        err.className = 'error-text';
        err.innerText = message;
        err.style.color = 'red';
        input.closest('.form-group').appendChild(err);
    }

    function resetModalErrors() {
        modal.querySelectorAll('.error-text').forEach(el => el.remove());
        modal.querySelectorAll('input').forEach(el => el.style.borderColor = '');
    }

    function clearForm() {
        modal.querySelectorAll('input:not([type="radio"]), textarea').forEach(el => el.value = '');
    }

    renderProducts(products);
});

// XÓA SẢN PHẨM
window.deleteProduct = (id) => {
    if (confirm("Bạn có chắc chắn muốn xóa?")) {
        let products = JSON.parse(localStorage.getItem('products')) || [];
        products = products.filter(p => p.id !== id);
        localStorage.setItem('products', JSON.stringify(products));
        location.reload();
    }
};
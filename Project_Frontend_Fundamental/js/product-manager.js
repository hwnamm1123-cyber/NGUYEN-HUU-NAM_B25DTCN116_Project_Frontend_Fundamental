// localStorage.clear();


document.addEventListener('DOMContentLoaded', () => {
   //ktao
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

    let currentPage = 1;
    const itemsPerPage = 5; //số sp 1 trang
    let editId = null; 
    let idDelete = null;
    let sortType = 'default'; // default | asc | desc

    // dom
    const productTableBody = document.getElementById('list-products');
    const paginationContainer = document.querySelector('.pagination');
    const modal = document.getElementById('productModal');
    const modalTitle = modal.querySelector('h2');
    const btnSubmit = modal.querySelector('.btn-submit');
    const btnAddProduct = document.querySelector('.btn-add');
    const searchInput = document.querySelector('.search-box input');
    const statusFilter = document.getElementById('statusFilter');
    const modalConfirm = document.querySelector('.modal-confirm-overlay');
    const btnHuyXoa = modalConfirm.querySelector('.btn-huy');
    const btnXacNhanXoa = modalConfirm.querySelector('.btn-xoa');
    const sortNameBtn = document.getElementById('sortName');

    //fr input
    const idInp = modal.querySelector('input[placeholder="Nhập mã sản phẩm"]');
    const nameInp = modal.querySelector('input[placeholder="Nhập tên sản phẩm"]');
    const categoryInp = modal.querySelector('select');
    const priceInp = modal.querySelector('input[placeholder="10.000.000"]');
    const stockInp = modal.querySelector('input[type="number"]');
    const discountInp = modal.querySelectorAll('input[type="number"]')[1];
    const imageInp = modal.querySelector('input[value*="http"]');
    const descInp = modal.querySelector('textarea');
    const statusRadios = modal.querySelectorAll('input[name="p-status"]');

    //hàm hiển thị
    function renderProducts() {
        const query = searchInput.value.toLowerCase().trim();
        const filterStatus = statusFilter ? statusFilter.value : 'all';

        //lọc
        const filteredData = products.filter(p => {
            const matchName = p.name.toLowerCase().includes(query);
            let matchStatus = true;
            if (filterStatus === 'active'){
                matchStatus = p.status === true;
            }

            if (filterStatus === 'inactive'){
                matchStatus = p.status === false;
            }

            return matchName && matchStatus;
        });


        //sắp xếp
        if (sortType === 'asc') {
            filteredData.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortType === 'desc') {
            filteredData.sort((a, b) => b.name.localeCompare(a.name));
        }

        // phân trag
        const totalPages = Math.ceil(filteredData.length / itemsPerPage);
        if (currentPage > totalPages && totalPages > 0){
            currentPage = totalPages;
        }
        
        const startIndex = (currentPage - 1) * itemsPerPage;
        const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

        //vẽ bảng
        productTableBody.innerHTML = '';
        paginatedData.forEach(item => {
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

        //nút phân trang
        renderPagination(totalPages);
    }

    sortNameBtn.onclick = () => {
        // def - asc - desc - def
        if (sortType === 'default'){
            sortType = 'asc';
            sortNameBtn.querySelector('i').className = 'fa-solid fa-arrow-up-a-z'; //đổi icon tăng
        } else if (sortType === 'asc'){
            sortType = 'desc';
            sortNameBtn.querySelector('i').className = 'fa-solid fa-arrow-down-z-a'; // đổi icon giảm
        } else {
            sortType = 'default';
            sortNameBtn.querySelector('i').className = 'fa-solid fa-sort'; //mddinh
        }

        currentPage = 1; //về trang 1 khi sx
        renderProducts(); //vẽ lại bảng
    };


    //hàm vẽ nút phân trang
    function renderPagination(totalPages){
        if (!paginationContainer){
            return;
        }
        paginationContainer.innerHTML = '';

        if (totalPages <= 1){
            return;
        }

        const btnPrev = document.createElement('button');
        btnPrev.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
        btnPrev.disabled = currentPage === 1;

        btnPrev.onclick = () => {
            currentPage--; 
            renderProducts(); 
        };

        paginationContainer.appendChild(btnPrev);

        for (let i = 1; i <= totalPages; i++){
            const btnPage = document.createElement('button');
            btnPage.innerText = i
            if (i === currentPage){
                btnPage.classList.add('active');
            }

            btnPage.onclick = () => { 
                currentPage = i; 
                renderProducts(); 
            };

            paginationContainer.appendChild(btnPage);
        }

        const btnNext = document.createElement('button');
        btnNext.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
        btnNext.disabled = currentPage === totalPages;

        btnNext.onclick = () => { 
            currentPage++; 
            renderProducts();
        };
        paginationContainer.appendChild(btnNext);
    }

    //chặn xóa khi còn 1 sp
    window.prepareDelete = (id, name) => {
        if (products.length <= 1){
            showSuccessToast('Bạn không thể xóa sản phẩm cuối cùng!');
            return;
        }

        idDelete = id;
        
        const nameStrong = modalConfirm.querySelector('strong');
        if (nameStrong){
            nameStrong.innerText = name;
        }

        modalConfirm.style.display = 'flex';
    };

    btnXacNhanXoa.onclick = () => {
        if (idDelete){
            products = products.filter(p => p.id !== idDelete);
            saveData();
            modalConfirm.style.display = 'none';
            renderProducts();
            showSuccessToast("Xóa thành công!");
            idDelete = null;
        }
    };

    //thếm sửa
    const openModal = () => { 
        modal.style.display = 'flex';
    };
    
    const closeModal = () => { 
        modal.style.display = 'none'; 
        resetModalErrors();
        clearForm();
        idInp.disabled = false;
        editId = null; 
    };

    btnAddProduct.onclick = () => {
        editId = null;
        modalTitle.innerText = "Thêm mới sản phẩm";
        btnSubmit.innerText = "Thêm";
        openModal();
    };

    //sửa
    window.openEditModal = (id) => {
        editId = id; 
        const p = products.find(p => p.id === id);
        if (!p) {
            return;
        }

        modalTitle.innerText = "Cập nhật sản phẩm";
        btnSubmit.innerText = "Lưu thay đổi";
        idInp.value = p.id;
        idInp.disabled = true;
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

    //thêm
    btnSubmit.onclick = () => {
        resetModalErrors();
        let isValid = true;
        if (!idInp.value.trim()){ 
            showError(idInp, "Mã không được trống"); 
            isValid = false; 
        }

        if (!nameInp.value.trim()){ 
            showError(nameInp, "Tên không được trống"); 
            isValid = false; 
        }

        if (isValid){
            const productData = {
                id: idInp.value.trim(),
                name: nameInp.value.trim(),
                category: categoryInp.value,
                price: Number(priceInp.value),
                stock: Number(stockInp.value),
                discount: Number(discountInp.value),
                status: statusRadios[0].checked,
                image: imageInp.value,
                description: descInp.value
            };

            if (editId){
                const index = products.findIndex(p => p.id === editId);
                products[index] = productData;
                showSuccessToast("Cập nhật thành công!");
            } else {
                if(products.some(p => p.id === productData.id)){
                    showError(idInp, "Mã sản phẩm đã tồn tại!");
                    return;
                }
                products.push(productData);
                showSuccessToast("Thêm mới thành công!");
            }
            saveData();
            renderProducts();
            closeModal();
        }
    };

    //cấc hàm hỗ trợ
    function saveData(){ 
        localStorage.setItem('products', JSON.stringify(products));
    }

    function showError(input, message){
        input.style.borderColor = 'red';
        const err = document.createElement('small');
        err.className = 'error-text';
        err.style.color = 'red';
        err.innerText = message;
        input.closest('.form-group').appendChild(err);
    }

    function resetModalErrors(){
        modal.querySelectorAll('.error-text').forEach(el => el.remove());
        modal.querySelectorAll('input').forEach(el => el.style.borderColor = '');
    }

    function clearForm(){ 
        modal.querySelectorAll('input:not([type="radio"]), textarea').forEach(el => el.value = '');
    }

    function showSuccessToast(msg){
        const toast = document.getElementById('toast-container');
        if(!toast) return;
        toast.querySelector('.toast-message').innerText = msg;
        toast.style.display = 'flex';
        setTimeout(() => { toast.style.display = 'none'; }, 2000);
    }

    //sk
    searchInput.addEventListener('input', () => { 
        currentPage = 1; 
        renderProducts(); 
    });

    statusFilter?.addEventListener('change', () => { 
        currentPage = 1; 
        renderProducts(); 
    });

    document.getElementById('closeModal').onclick = closeModal;
    document.getElementById('btnCancelProduct').onclick = closeModal;
    btnHuyXoa.onclick = () => { 
        modalConfirm.style.display = 'none';
        idDelete = null;
    };

    renderProducts();
});
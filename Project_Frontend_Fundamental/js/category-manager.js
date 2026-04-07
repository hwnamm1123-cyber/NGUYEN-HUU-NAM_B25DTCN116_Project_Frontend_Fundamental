// localStorage.clear();

document.addEventListener('DOMContentLoaded', () => {
    window.onload = () => {
        if (!JSON.parse(localStorage.getItem("currentUser"))) {
            window.location.replace('../pages/login.html');
        }
    }
    //ktao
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

    let currentPage = 1;
    const itemsPerPage = 5; //số sp 1 trang
    let editId = null; 
    let idDelete = null;
    let sortType = 'default'; // default | asc | desc

    // dom
    const tableBody = document.querySelector('.data-table tbody');
    const paginationContainer = document.querySelector('.pagination'); // Cần có div này trong HTML
    const modal = document.getElementById('modalAdd');
    const modalTitle = modal.querySelector('h2');
    const btnSubmit = modal.querySelector('.btn-submit');
    const btnAddCategory = document.querySelector('.btn-add');
    const searchInput = document.querySelector('.search-box input');
    const statusFilter = document.querySelector('.status-select');

    const sortNameBtn = document.getElementById('sortName');

    const idInp = modal.querySelector('input[placeholder="Nhập mã danh mục"]');
    const nameInp = modal.querySelector('input[placeholder="Nhập tên danh mục"]');
    const radioStatus = modal.querySelectorAll('input[name="status"]');

    const modalConfirm = document.querySelector('.modal-confirm-overlay');
    const btnHuyXoa = modalConfirm.querySelector('.btn-huy');
    const btnXacNhanXoa = modalConfirm.querySelector('.btn-xoa');

    // hthi phan trang
    function renderCategories(){
        const searchText = searchInput.value.toLowerCase().trim();
        const filterVal = statusFilter.value;

        //loc
        const filteredData = categories.filter(c => {
            const matchName = c.name.toLowerCase().includes(searchText);
            let matchStatus = true;
            if (filterVal === "Đang hoạt động"){
                matchStatus = (c.status === true);
            }
            else if (filterVal === "Ngừng hoạt động"){
                matchStatus = (c.status === false);
            }
            return matchName && matchStatus;
        });

        
        //sx
        if (sortType === 'asc'){
            filteredData.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortType === 'desc'){
            filteredData.sort((a, b) => b.name.localeCompare(a.name));
        }

        //PHAN TRAG
        const totalPages = Math.ceil(filteredData.length / itemsPerPage);
        if (currentPage > totalPages && totalPages > 0){
            currentPage = totalPages;
        }
        
        const startIndex = (currentPage - 1) * itemsPerPage;
        const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

        //bảng
        tableBody.innerHTML = '';
        paginatedData.forEach(item => {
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
                    <i onclick="deleteCategory('${item.id}', '${item.name}')">
                        <img src="../assets/icons/ThungRac.png" width="25px" style="cursor:pointer">
                    </i>
                    <i onclick="openEditCategory('${item.id}')">
                        <img src="../assets/icons/ButChi.png" width="25px" style="cursor:pointer">
                    </i>
                </td>
            `;
            tableBody.appendChild(tr);
        });

        //nút phân trag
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
        renderCategories(); //vẽ lại bảng
    };

    //hàm vẽ nút phân trang
        function renderPagination(totalPages) {
            if (!paginationContainer){
                return;
            }

            paginationContainer.innerHTML = '';
            if (totalPages <= 1){
                return;
            }

            const btnPrev = document.createElement('button');
            btnPrev.innerHTML = '‹';
            btnPrev.disabled = currentPage === 1;

            btnPrev.onclick = () => { 
                currentPage--; renderCategories(); 
            };

            paginationContainer.appendChild(btnPrev);

            for (let i = 1; i <= totalPages; i++){
                const btnPage = document.createElement('button');
                btnPage.innerText = i;

                if (i === currentPage){
                    btnPage.classList.add('active');
                }

                btnPage.onclick = () => {
                    currentPage = i; renderCategories();
                };
                paginationContainer.appendChild(btnPage);
            }

            const btnNext = document.createElement('button');
            btnNext.innerHTML = '›';
            btnNext.disabled = currentPage === totalPages;

            btnNext.onclick = () => { 
                currentPage++; 
                renderCategories(); 
            };

            paginationContainer.appendChild(btnNext);
        }

    // XÓA
    window.deleteCategory = (id, name) => {
        //chặn xóa nếu chỉ còn đúng 1 danh mục trong hệ thống
        if (categories.length <= 1){
            alert("Bạn không thể xóa danh mục cuối cùng!");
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
            categories = categories.filter(c => c.id !== idDelete);
            saveToLocal();
            modalConfirm.style.display = 'none';
            renderCategories();
            showSuccessToast("Xóa danh mục thành công");
            idDelete = null;
        }
    };

    btnHuyXoa.onclick = () => {
        modalConfirm.style.display = 'none';
        idDelete = null;
    };

    //thêm sauwr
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
        if (!category){
            return;
        }

        modalTitle.innerText = "Cập nhật danh mục";
        btnSubmit.innerText = "Lưu thay đổi";
        idInp.value = category.id;
        idInp.disabled = true;
        nameInp.value = category.name;

        category.status ? radioStatus[0].checked = true : radioStatus[1].checked = true;
        modal.style.display = 'flex';
    };

    btnSubmit.onclick = () => {
        resetErrors();
        const idVal = idInp.value.trim();
        const nameVal = nameInp.value.trim();

        if (!idVal || !nameVal){
            if (!idVal) showError(idInp, "Mã không được để trống");
            if (!nameVal) showError(nameInp, "Tên không được để trống");
            return;
        }

        const categoryData = {
            id: idVal,
            name: nameVal,
            status: radioStatus[0].checked
        };

        if (editId){
            const index = categories.findIndex(c => c.id === editId);
            categories[index] = categoryData;
            showSuccessToast('Cập nhật thành công!');
        } else {
            if (categories.some(c => c.id === categoryData.id)){
                showError(idInp, "Mã danh mục đã tồn tại!");
                return;
            } 
            categories.push(categoryData);
            showSuccessToast('Thêm mới thành công!');
        }

        saveToLocal();
        renderCategories();
        closeModal();
    };

    // CÁc hàm hỗ trợ
    function saveToLocal(){
        localStorage.setItem('categories', JSON.stringify(categories));
    }

    const closeModal = () => {
        modal.style.display = "none";
        resetErrors();
        editId = null;
    };

    function showError(input, msg){
        input.style.borderColor = '#ff4d4f';
        const err = document.createElement('small');
        err.className = 'err-msg';
        err.innerText = msg;
        err.style.color = '#ff4d4f';
        input.parentNode.appendChild(err);
    }

    function resetErrors(){
        modal.querySelectorAll('.err-msg').forEach(el => el.remove());
        modal.querySelectorAll('input').forEach(el => el.style.borderColor = '#ddd');
    }

    function clearForm(){
        idInp.value = '';
        nameInp.value = '';
        radioStatus[0].checked = true;
    }

    function showSuccessToast(message){
        const toast = document.getElementById('toast-container');

        if (!toast){
            return;
        }

        toast.querySelector(".toast-message").innerText = message;
        toast.style.display = 'flex';
        setTimeout(() => { 
            toast.style.display = 'none'; 
        }, 2500);
    }

    // sk
    searchInput.addEventListener('input', () => { 
        currentPage = 1; renderCategories(); 
    });

    statusFilter.addEventListener('change', () => { 
        currentPage = 1; renderCategories();
     });

    document.getElementById('btnCloseIcon').onclick = closeModal;
    document.getElementById('btnCancel').onclick = closeModal;

    renderCategories();
});
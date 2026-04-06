// localStorage.clear();

// load html trước
document.addEventListener('DOMContentLoaded', () =>{
    //khởi tạo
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

    let editId = null; // ktra sửa
    let idDelete = null; //ktra xóa

    //dom
    const tableBody = document.querySelector('.data-table tbody');
    const modal = document.getElementById('modalAdd');
    const modalTitle = modal.querySelector('h2');
    const btnSubmit = modal.querySelector('.btn-submit');
    const btnAddCategory = document.querySelector('.btn-add');
    const searchInput = document.querySelector('.search-box input');
    const statusFilter = document.querySelector('.status-select');

    //đoạn thêm nhập
    const idInp = modal.querySelector('input[placeholder="Nhập mã danh mục"]');
    const nameInp = modal.querySelector('input[placeholder="Nhập tên danh mục"]');
    const radioStatus = modal.querySelectorAll('input[name="status"]');

    //đoạn xóa
    const modalConfirn = document.querySelector('.modal-confirm-overlay');
    const btnHuyXoa = modalConfirn.querySelector('.btn-huy');
    const btnXacNhanXoa = modalConfirn.querySelector('.btn-xoa');

    // HÀM HIỂN THỊ
    function renderCategories(){
        //lấy giá trị
        const searchText = searchInput.value.toLocaleLowerCase().trim();
        const filterVal = statusFilter.value;

        //lọc trạng thái
        const filteredData = categories.filter(c => {
            const matchName = c.name.toLocaleLowerCase().includes(searchText);

            //kiểm tra trạng thái
            let matchStatus = true;
            if(filterVal === "Đang hoạt động") matchStatus = (c.status === true);
            else if(filterVal === "Ngừng hoạt động") matchStatus = (c.status === false);

            //return
            return matchName && matchStatus
        });

        //láy gtri html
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
    };


    // CHỨC NĂNG XÓA
    window.deleteCategory = (id, name) => {
        idDelete = id;

        //ẩn hiện hộp thoại xác nhận
        const nameStrong = modalConfirn.querySelector('.-message modalstrong');
        if(nameStrong) nameStrong.innerText = name;
        modalConfirn.style.display = 'flex';
    };

    btnXacNhanXoa.onclick = () => {
        if(idDelete){
            //lọc
            categories = categories.filter(c => c.id !== idDelete);
            //lưu vào local
            localStorage.setItem('categories', JSON.stringify(categories));

            modalConfirn.setItem.display = 'none'
            renderCategories();

            if (typeof showSuccessToast === "function"){
                showSuccessToast("Xóa danh mục thành công");
            }

            idDelete = null;
        }
    };

    btnHuyXoa.onclick = () => {
        modalConfirn.style.display = 'none';
        idDelete = null;
    }


    // CHỨC NĂNG THÊM VÀ SỬA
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
        idInp.disabled = true;
        nameInp.value = category.name;
        category.status ? radioStatus[0].checked = true : radioStatus[1].checked = true;

        modal.style.display = 'flex';
    };

    btnSubmit.onclick = () => {
        resetErrors() //dọn tbao cũ
        if (!idInp.value.trim() || !nameInp.value.trim()){
            if(!idInp.value.trim()) showError(idInp, "Mã không được để trống");
            if(!nameInp.vale.trim()) showError(nameInp, "Tên không được để trống");
            return;
        }

        const categoryData = {
            id: idInp.value.trim(),
            name: nameInp.value.trim(),
            status: radioStatus[0].checked
        };

        if (editId){
            const index = categories.findIndex(c => c.id === editId);
            categories[index] = categoryData;
        } else {
            if (categories.some(s => c.id === categoryData.id)){
                showSuccessToast(idInp, "Mã danh mục đã tồn tại!");
                return;
            } 
            categories.push(categoryData);
            showSuccessToast('Cập nhật thành công!');
        }

        localStorage.setItem('categories', JSON.stringify(categories));
        renderCategories();
        closeModal();
    };


    // CÁC HÀM HỖ TRỢ

    // đóng của sổ
    const closeModal = () => {
        modal.style.display = "none";
        resetErrors();
        editId = null;
    };

    //hiện tbao lỗi
    function showError(input, msg){
        input.style.borderColor = '#ff4d4f';
        const err = document.createElement('small');
        err.className = 'err-msg';
        err.innerText = msg;
        err.style.color = '#ff4d4f';
        //có thể sử dụng parentElement
        input.parentNode.appendChild(err);
    }

    function resetErrors() {
        modal.querySelectorAll('.err-msg').forEach(el => el.remove());
        modal.querySelectorAll('input').forEach(el => el.style.borderColor = '#ddd');
    }

    //clea form khi nhập đúng
    function clearForm() {
        idInp.value = '';
        nameInp.value = '';
        radioStatus[0].checked = true;
    }

    //hiện thị tbao
    function showSuccessToast(message){
        const toast = document.getElementById('toast-container');
        if(!toast){
            return;
        } 

        toast.querySelector(".toast-message").innerText = message;
        toast.style.display = 'flex';

        //cài thời gian xuất hiện tbao
        setTimeout(() => {
            toast.style.display = 'none';
        }, 2500);
    }
    

    //các sk
    searchInput.addEventListener('input', renderCategories);
    statusFilter.addEventListener('change', renderCategories);

    document.getElementById('btnCloseIcon').onclick = closeModal;
    document.getElementById('btnCancel').onclick = closeModal;

    //chạy
    renderCategories();
});
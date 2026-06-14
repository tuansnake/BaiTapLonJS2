// js/admin.js

document.addEventListener("DOMContentLoaded", () => {
    // KIỂM TRA BẢO MẬT: Nếu không phải tài khoản admin đăng nhập thì chặn vĩnh viễn không cho vào
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentUser = localStorage.getItem('currentUser');
    if (isLoggedIn !== 'true' || currentUser !== 'admin') {
        alert('Cảnh báo! Khu vực giới hạn chỉ dành cho Quản trị viên hệ thống.');
        window.location.href = 'trangchu.html';
        return;
    }

    let currentSection = "slides"; // Mặc định mở mục slide đầu tiên

    const tabItems = document.querySelectorAll(".tab-item");
    const sectionTitle = document.getElementById("sectionTitle");
    const formActionTitle = document.getElementById("formActionTitle");
    const adminCrudForm = document.getElementById("adminCrudForm");
    
    // Các phần tử input form
    const itemId = document.getElementById("itemId");
    const itemCategory = document.getElementById("itemCategory");
    const itemTitle = document.getElementById("itemTitle");
    const itemDesc = document.getElementById("itemDesc");
    const itemImg = document.getElementById("itemImg");
    const itemType = document.getElementById("itemType");

    // Khởi chạy nạp danh sách dữ liệu ban đầu
    loadSectionData();

    // Sự kiện chuyển đổi giữa các tab danh mục quản lý
    tabItems.forEach(tab => {
        tab.addEventListener("click", () => {
            tabItems.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            currentSection = tab.getAttribute("data-section");
            sectionTitle.textContent = `Quản Lý ${tab.textContent.trim()}`;
            
            resetForm();
            adjustFormFields();
            loadSectionData();
        });
    });

    // Ẩn/Hiện linh hoạt các ô nhập liệu tùy theo cấu trúc dữ liệu của từng tab
    function adjustFormFields() {
        const groupCategory = document.getElementById("groupCategory");
        const groupDesc = document.getElementById("groupDesc");
        const groupType = document.getElementById("groupType");

        // Mặc định hiện tất cả
        groupCategory.classList.remove("hidden");
        groupDesc.classList.remove("hidden");
        groupType.classList.add("hidden");

        if (currentSection === "reviews" || currentSection === "events" || currentSection === "gear" || currentSection === "ads") {
            groupCategory.classList.add("hidden");
            groupDesc.classList.add("hidden");
        } else if (currentSection === "news" || currentSection === "intro") {
            groupCategory.classList.add("hidden");
            if(currentSection === "news") groupDesc.classList.add("hidden");
            groupType.classList.remove("hidden"); // Hiện select loại hiển thị (Cột trái/phải, bài lớn/nhỏ)
        }
    }

    function getStorageKey() {
        return `ptitgame_${currentSection}`;
    }

    function getLocalData() {
        return JSON.parse(localStorage.getItem(getStorageKey())) || [];
    }

    function saveLocalData(data) {
        localStorage.setItem(getStorageKey(), JSON.stringify(data));
    }

    // TẢI VÀ IN DỮ LIỆU RA BẢNG HTML TABLE
    function loadSectionData() {
        const headersTr = document.getElementById("tableHeaders");
        const dataBody = document.getElementById("tableDataBody");
        const data = getLocalData();

        dataBody.innerHTML = "";

        // Thiết lập tiêu đề cột linh động cho từng tab cụ thể
        let headersHtml = `<th>Hình ảnh</th><th>Tiêu đề</th>`;
        if (currentSection === "slides") headersHtml += `<th>Phân loại</th><th>Mô tả ngắn</th>`;
        if (currentSection === "news" || currentSection === "intro") headersHtml += `<th>Vị trí phân loại</th>`;
        headersHtml += `<th style="width: 150px;">Thao tác</th>`;
        headersTr.innerHTML = headersHtml;

        if (data.length === 0) {
            dataBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#666;">Chưa có dữ liệu nào trong mục này.</td></tr>`;
            return;
        }

        // Tạo các hàng dữ liệu đổ vào bảng
        data.forEach(item => {
            let trHtml = `<tr>`;
            trHtml += `<td>${item.img ? `<img src="${item.img}" class="table-img">` : '<span style="color:#555">Không ảnh</span>'}</td>`;
            trHtml += `<td style="font-weight:600;">${item.title}</td>`;
            
            if (currentSection === "slides") {
                trHtml += `<td>${item.category || ""}</td>`;
                trHtml += `<td>${item.desc || ""}</td>`;
            }
            if (currentSection === "news" || currentSection === "intro") {
                let typeText = item.type;
                if(typeText === "left") typeText = "Cột Trái (Có ảnh)";
                if(typeText === "right") typeText = "Cột Phải (Chỉ có chữ)";
                if(typeText === "featured") typeText = "Nội dung lớn bên Trái";
                if(typeText === "sub") typeText = "Hàng nhỏ bên Phải";
                trHtml += `<td><span style="color: #00bcd4;">${typeText}</span></td>`;
            }

            trHtml += `
                <td>
                    <button class="btn-edit" onclick="editItem('${item.id}')"><i class="fa-solid fa-pen-to-square"></i> Sửa</button>
                    <button class="btn-delete" onclick="deleteItem('${item.id}')"><i class="fa-solid fa-trash"></i> Xóa</button>
                </td>
            `;
            trHtml += `</tr>`;
            dataBody.innerHTML += trHtml;
        });
    }

    // LẮP LOGIC CRUD: THÊM MỚI HOẶC SỬA (UPDATE) DỮ LIỆU KHI SUBMIT FORM
    adminCrudForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const idValue = itemId.value;
        let data = getLocalData();

        if (idValue) {
            // Chế độ UPDATE (Sửa đổi phần tử đang chọn)
            data = data.map(item => {
                if (item.id === idValue) {
                    return {
                        id: item.id,
                        title: itemTitle.value.trim(),
                        img: itemImg.value.trim(),
                        category: itemCategory.value.trim(),
                        desc: itemDesc.value.trim(),
                        type: itemType.value,
                        link: item.link || "#"
                    };
                }
                return item;
            });
            alert("Cập nhật thông tin thành công!");
        } else {
            // Chế độ CREATE (Thêm mới tinh một phần tử)
            const newItem = {
                id: currentSection.substring(0, 2) + Date.now(), // Tạo ID duy nhất ngẫu nhiên
                title: itemTitle.value.trim(),
                img: itemImg.value.trim(),
                category: itemCategory.value.trim(),
                desc: itemDesc.value.trim(),
                type: itemType.value,
                link: "#"
            };
            data.push(newItem);
            alert("Thêm nội dung mới thành công!");
        }

        saveLocalData(data);
        resetForm();
        loadSectionData();
    });

    // Điền dữ liệu lên form để chuẩn bị sửa đổi
    window.editItem = function(id) {
        const data = getLocalData();
        const item = data.find(i => i.id === id);
        if (!item) return;

        itemId.value = item.id;
        itemTitle.value = item.title || "";
        itemImg.value = item.img || "";
        itemCategory.value = item.category || "";
        itemDesc.value = item.desc || "";
        itemType.value = item.type || "left";

        formActionTitle.textContent = "Chỉnh Sửa Thông Tin";
        document.getElementById("btnSubmitForm").textContent = "Cập nhật thay đổi";
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // THAO TÁC XÓA DỮ LIỆU
    window.deleteItem = function(id) {
        if (confirm("Bạn có chắc chắn muốn xóa vĩnh viễn nội dung này không?")) {
            let data = getLocalData();
            data = data.filter(item => item.id !== id);
            saveLocalData(data);
            loadSectionData();
            alert("Đã xóa dữ liệu thành công.");
        }
    };

    document.getElementById("btnResetForm").addEventListener("click", resetForm);

    function resetForm() {
        adminCrudForm.reset();
        itemId.value = "";
        formActionTitle.textContent = "Thêm Nội Dung Mới";
        document.getElementById("btnSubmitForm").textContent = "Lưu dữ liệu";
    }
});
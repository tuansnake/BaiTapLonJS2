document.addEventListener('DOMContentLoaded', () => {
    // 1. KIỂM TRA ĐĂNG NHẬP VÀ BẢO MẬT ADMIN
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentUser = localStorage.getItem('currentUser');
    
    if (isLoggedIn !== 'true' || !currentUser) {
        alert('Bạn cần đăng nhập để xem hồ sơ!');
        window.location.href = 'trangchu.html';
        return;
    }

    // ĐÃ CẬP NHẬT: Chặn vĩnh viễn không cho Admin vào trang hồ sơ thành viên
    if (currentUser === 'admin') {
        alert('Quản trị viên không sử dụng hồ sơ cá nhân! Hệ thống tự động chuyển hướng.');
        window.location.href = 'admin.html';
        return;
    }

    const changeAvatarBtn = document.getElementById('changeAvatarBtn');
    
    const displayNameInput = document.getElementById('profileDisplayName');
    const phoneInput = document.getElementById('profilePhone');
    const emailInput = document.getElementById('profileEmail');
    const accountTypeTxt = document.getElementById('accountTypeTxt');

    const editNameBtn = document.getElementById('editNameBtn');
    const editPhoneBtn = document.getElementById('editPhoneBtn');
    const editEmailBtn = document.getElementById('editEmailBtn');

    const passwordModal = document.getElementById('passwordModal');
    const confirmPassInput = document.getElementById('confirmPassInput');
    const btnCancelPass = document.getElementById('btnCancelPass');
    const btnConfirmPass = document.getElementById('btnConfirmPass');

    let users = JSON.parse(localStorage.getItem('ptitgame_users')) || [];
    let userIndex = users.findIndex(u => u.account === currentUser);
    let currentUserData = users[userIndex];

    if (!currentUserData) return;

    // --- CÔNG CỤ ĐO KÍCH THƯỚC CHỮ CHUẨN PIXEL ---
    const textMeasurer = document.createElement('span');
    textMeasurer.style.visibility = 'hidden';
    textMeasurer.style.position = 'absolute';
    textMeasurer.style.whiteSpace = 'pre';
    textMeasurer.style.fontSize = '22px'; 
    textMeasurer.style.fontWeight = '800'; 
    textMeasurer.style.fontFamily = "'Montserrat', sans-serif";
    document.body.appendChild(textMeasurer);

    function autoResizeName() {
        textMeasurer.textContent = displayNameInput.value || "Tên";
        const exactWidth = textMeasurer.getBoundingClientRect().width;
        displayNameInput.style.width = (exactWidth + 2) + 'px'; 
    }

    // 3. ĐỔ DỮ LIỆU BAN ĐẦU
    displayNameInput.value = currentUserData.displayName || "";
    autoResizeName(); 
    
    displayNameInput.addEventListener('input', autoResizeName);

    const isEmailAccount = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentUserData.account);
    
    if (isEmailAccount) {
        if(accountTypeTxt) accountTypeTxt.textContent = "Thành viên";
        emailInput.value = currentUserData.account;
        phoneInput.value = currentUserData.phoneNumber || "";
    } else {
        if(accountTypeTxt) accountTypeTxt.textContent = "Thành viên";
        phoneInput.value = currentUserData.account;
        emailInput.value = currentUserData.emailAddress || "";
    }

    // 4. HÀM XỬ LÝ CHUNG CHO NÚT BẤM VÀ LƯU
    function setupInlineEdit(inputEl, iconEl, fieldType, isPrimaryField) {
        iconEl.addEventListener('click', () => {
            if (iconEl.classList.contains('fa-pen')) {
                if (isPrimaryField) {
                    openPasswordModal(() => unlockField(inputEl, iconEl));
                } else {
                    unlockField(inputEl, iconEl);
                }
            } else {
                saveField(inputEl, iconEl, fieldType, isPrimaryField);
            }
        });
    }

    function unlockField(inputEl, iconEl) {
        inputEl.disabled = false;
        inputEl.classList.add('editing');
        inputEl.focus();
        inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length);
        
        iconEl.classList.remove('fa-pen');
        iconEl.classList.add('fa-check');
        iconEl.title = "Lưu thay đổi";
    }

    function lockField(inputEl, iconEl) {
        inputEl.disabled = true;
        inputEl.classList.remove('editing');
        iconEl.classList.remove('fa-check');
        iconEl.classList.add('fa-pen');
        iconEl.title = "Chỉnh sửa";
    }

    function saveField(inputEl, iconEl, fieldType, isPrimaryField) {
        const val = inputEl.value.trim();

        if (fieldType === 'name' && val === "") {
            alert('Tên hiển thị không được để trống!');
            return;
        }
        if (fieldType === 'phone' && val !== "" && !/^\d{9,11}$/.test(val)) {
            alert('Số điện thoại phải bao gồm 9-11 chữ số!');
            return;
        }
        if (fieldType === 'email' && val !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
            alert('Định dạng Email không chính xác!');
            return;
        }
        if (isPrimaryField && val === "") {
            alert('Tài khoản đăng nhập gốc không được để trống!');
            return;
        }

        if (fieldType !== 'name' && val !== "") {
            const isDuplicate = users.some(u => u.account === val || u.emailAddress === val || u.phoneNumber === val);
            if (isDuplicate && val !== currentUserData.account && val !== currentUserData.phoneNumber && val !== currentUserData.emailAddress) {
                alert('Thông tin này (SĐT/Email) đã được một tài khoản khác sử dụng!');
                return;
            }
        }

        if (fieldType === 'name') {
            currentUserData.displayName = val;
            localStorage.setItem('currentName', val);
        } else if (fieldType === 'phone') {
            if (isPrimaryField) currentUserData.account = val;
            else currentUserData.phoneNumber = val;
        } else if (fieldType === 'email') {
            if (isPrimaryField) currentUserData.account = val;
            else currentUserData.emailAddress = val;
        }

        users[userIndex] = currentUserData;
        localStorage.setItem('ptitgame_users', JSON.stringify(users));

        if (isPrimaryField) {
            localStorage.setItem('currentUser', val);
        }

        lockField(inputEl, iconEl);
    }

    setupInlineEdit(displayNameInput, editNameBtn, 'name', false);
    setupInlineEdit(phoneInput, editPhoneBtn, 'phone', !isEmailAccount);
    setupInlineEdit(emailInput, editEmailBtn, 'email', isEmailAccount);

    // 5. XỬ LÝ MODAL MẬT KHẨU
    let onSuccessCallback = null;

    function openPasswordModal(successCallback) {
        onSuccessCallback = successCallback;
        confirmPassInput.value = "";
        passwordModal.classList.remove('hidden');
        confirmPassInput.focus();
    }

    function closePasswordModal() {
        passwordModal.classList.add('hidden');
        onSuccessCallback = null;
    }

    btnCancelPass.addEventListener('click', closePasswordModal);

    btnConfirmPass.addEventListener('click', () => {
        const pass = confirmPassInput.value;
        if (pass === currentUserData.password) {
            const callback = onSuccessCallback; 
            closePasswordModal(); 
            if (callback) callback(); 
        } else {
            alert("Mật khẩu không chính xác! Không thể cấp quyền chỉnh sửa.");
        }
    });

    if (changeAvatarBtn) {
        changeAvatarBtn.addEventListener('click', () => {
            const randomId = Math.floor(Math.random() * 70) + 1;
            profileAvatar.src = `https://i.pravatar.cc/150?img=${randomId}`;
        });
    }
});
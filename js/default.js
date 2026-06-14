document.addEventListener("DOMContentLoaded", () => {
    const jsFileUrl = import.meta.url;
    const navbarUrl = new URL('../components/navbar.html', jsFileUrl).href;
    const footerUrl = new URL('../components/footer.html', jsFileUrl).href;

    fetch(navbarUrl)
        .then(response => response.text())
        .then(data => {
            const navbarBox = document.getElementById("global-navbar");
            if (navbarBox) {
                navbarBox.innerHTML = data;
                initLoginLogic(); 
            }
        });

    fetch(footerUrl)
        .then(response => response.text())
        .then(data => {
            const footerBox = document.getElementById("global-footer");
            if (footerBox) footerBox.innerHTML = data;
        });
});

function initLoginLogic() {
    const loginBtn = document.getElementById('loginBtn');
    const loginSidebar = document.getElementById('loginSidebar');
    const closeSidebar = document.getElementById('closeSidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    
    const tabLogin = document.getElementById('tabLogin');
    const tabRegister = document.getElementById('tabRegister');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const sidebarTitle = document.getElementById('sidebarTitle');
    
    const userProfile = document.getElementById('userProfile');
    const logoutBtn = document.getElementById('logoutBtn');
    let menuTimeout;

    if (!localStorage.getItem('ptitgame_users')) {
        localStorage.setItem('ptitgame_users', JSON.stringify([]));
    }

    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const currentUser = localStorage.getItem('currentUser');
        
        if (isLoggedIn === 'true') {
            if (loginBtn) loginBtn.classList.add('hidden');
            if (userProfile) {
                userProfile.classList.remove('hidden');
                
                const dropdownMenu = document.getElementById('userDropdown');
                const existAdminLink = document.getElementById('adminDashboardLink');
                const profileLink = dropdownMenu ? dropdownMenu.querySelector('a[href="profile.html"]') : null;
                
                // NẾU LÀ ADMIN: Xóa/Ẩn mục Hồ sơ cá nhân
                if (currentUser === 'admin') {
                    if (profileLink) profileLink.style.display = 'none'; // Ẩn nút Hồ sơ
                    
                    if (!existAdminLink && dropdownMenu) {
                        const adminLink = document.createElement('a');
                        adminLink.id = 'adminDashboardLink';
                        adminLink.href = 'admin.html';
                        adminLink.innerHTML = `<i class="fa-solid fa-user-gear" style="color: red;"></i> Trang quản trị`;
                        dropdownMenu.insertBefore(adminLink, logoutBtn);
                    }
                } else {
                    // Nếu là cơ chế người dùng bình thường thì vẫn hiện Hồ sơ
                    if (profileLink) profileLink.style.display = 'flex';
                    if (existAdminLink) existAdminLink.remove();
                }
            }
        } else {
            if (loginBtn) loginBtn.classList.remove('hidden');
            if (userProfile) userProfile.classList.add('hidden');
        }
    }
    checkLoginStatus();

    if(tabLogin && tabRegister) {
        tabLogin.addEventListener('click', () => {
            tabLogin.style.color = 'red';
            tabRegister.style.color = '#888';
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
            sidebarTitle.textContent = "ĐĂNG NHẬP";
        });
        tabRegister.addEventListener('click', () => {
            tabRegister.style.color = '#00bcd4';
            tabLogin.style.color = '#888';
            registerForm.classList.remove('hidden');
            loginForm.classList.add('hidden');
            sidebarTitle.textContent = "ĐĂNG KÝ";
        });
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            loginSidebar.classList.add('active');
            sidebarOverlay.classList.add('active');
        });
    }
    if (closeSidebar) closeSidebar.addEventListener('click', closeSidebarFunc);
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebarFunc);

    function closeSidebarFunc() {
        loginSidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    }

    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const accountInput = document.getElementById('regAccount').value.trim();
            const displayNameInput = document.getElementById('regDisplayName').value.trim();
            const passwordInput = document.getElementById('regPassword').value;
            const confirmPasswordInput = document.getElementById('regConfirmPassword').value;

            if (passwordInput !== confirmPasswordInput) {
                alert('Mật khẩu xác nhận không trùng khớp!');
                return;
            }

            const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(accountInput);
            const isPhone = /^\d{9,11}$/.test(accountInput);

            if (!isEmail && !isPhone) {
                alert('Lỗi: Tài khoản đăng ký bắt buộc phải là Số điện thoại hoặc Email!');
                return;
            }

            if (accountInput.toLowerCase() === 'admin') {
                alert('Tài khoản này được hệ thống bảo vệ!');
                return;
            }

            let users = JSON.parse(localStorage.getItem('ptitgame_users'));
            const isExist = users.some(u => u.account.toLowerCase() === accountInput.toLowerCase());
            
            if (isExist) {
                alert('Tài khoản này đã được đăng ký trên hệ thống!');
                return;
            }

            users.push({ 
                account: accountInput, 
                displayName: displayNameInput, 
                password: passwordInput 
            });
            localStorage.setItem('ptitgame_users', JSON.stringify(users));
            
            alert(`Đăng ký thành công!`);
            tabLogin.click();
            registerForm.reset();
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const userInput = document.getElementById('username').value.trim();
            const passInput = document.getElementById('password').value;

            if (userInput === 'admin' && passInput === 'admin123') {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', 'admin');
                localStorage.setItem('currentName', 'Quản Trị Viên');
                alert('Đăng nhập thành công với quyền Admin!');
                closeSidebarFunc();
                checkLoginStatus();
                loginForm.reset();
                return;
            }

            let users = JSON.parse(localStorage.getItem('ptitgame_users'));
            const validUser = users.find(u => u.account === userInput && u.password === passInput);

            if (validUser) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', validUser.account);
                localStorage.setItem('currentName', validUser.displayName);
                alert(`Đăng nhập thành công! Xin chào ${validUser.displayName}`);
                closeSidebarFunc();
                checkLoginStatus();
                loginForm.reset();
            } else {
                alert('Tài khoản hoặc mật khẩu không đúng!');
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.setItem('isLoggedIn', 'false');
            localStorage.removeItem('currentUser');
            localStorage.removeItem('currentName');
            alert('Đã đăng xuất.');
            checkLoginStatus();
            window.location.href = 'trangchu.html';
        });
    }

    if (userProfile) {
        userProfile.addEventListener('mouseenter', () => {
            clearTimeout(menuTimeout);
            const dropdown = userProfile.querySelector('.dropdown-menu');
            if (dropdown) dropdown.classList.add('show');
        });
        userProfile.addEventListener('mouseleave', () => {
            const dropdown = userProfile.querySelector('.dropdown-menu');
            if (dropdown) {
                menuTimeout = setTimeout(() => {
                    dropdown.classList.remove('show');
                }, 600);
            }
        });
    }
}
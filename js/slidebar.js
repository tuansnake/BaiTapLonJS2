let slideIndex = 0;
let slideInterval;

// Hàm này sẽ được file render-home.js gọi SAU KHI nó đã đổ ảnh ra màn hình xong
function initSlider() {
    const wrapper = document.querySelector('.slider-wrapper');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.nav-btn.prev');
    const nextBtn = document.querySelector('.nav-btn.next');
    const dots = document.querySelectorAll('.dot');

    // Nếu HTML chưa render xong ảnh thì thoát ra để không bị lỗi
    if (!wrapper || slides.length === 0) return;

    // Hàm chuyển đổi Slider
    function showSlide(index) {
        if (index >= slides.length) slideIndex = 0; // Kịch khung phải -> Về đầu
        else if (index < 0) slideIndex = slides.length - 1; // Kịch khung trái -> Về cuối
        else slideIndex = index;

        // Dịch chuyển khung ngang
        wrapper.style.transform = `translateX(-${slideIndex * 100}%)`;

        // Đổi màu chấm bi bên dưới
        dots.forEach(d => d.classList.remove('active'));
        if (dots[slideIndex]) dots[slideIndex].classList.add('active');
    }

    // Chuyển ảnh tiếp theo
    function nextSlide() {
        showSlide(slideIndex + 1);
    }

    // Lùi ảnh trước đó
    function prevSlide() {
        showSlide(slideIndex - 1);
    }

    // Reset lại đồng hồ đếm ngược tự trượt
    function startAutoPlay() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000); // 5 giây tự trượt
    }

    // BẮT SỰ KIỆN NÚT BẤM
    if (nextBtn) {
        nextBtn.onclick = () => {
            nextSlide();
            startAutoPlay(); // Bấm xong thì phải reset thời gian tự trượt
        };
    }

    if (prevBtn) {
        prevBtn.onclick = () => {
            prevSlide();
            startAutoPlay();
        };
    }

    // Bắt sự kiện bấm vào các chấm tròn
    dots.forEach((dot, index) => {
        dot.onclick = () => {
            showSlide(index);
            startAutoPlay();
        };
    });

    // Kích hoạt ngay lần đầu tiên
    showSlide(0);
    startAutoPlay();
}

// Mở khoá hàm này ra toàn cầu để file khác gọi được
window.initSlider = initSlider;
// js/render-home.js

document.addEventListener("DOMContentLoaded", () => {
    renderSlides();
    renderReviews();
    renderNews();
    renderEvents();
    renderGear();
    renderAds();
    renderIntro();
    
    // Đợi nhúng slide HTML xong rồi khởi chạy slider logic điều hướng trượt
    setTimeout(() => {
        if (typeof initSlider === "function") {
            initSlider();
        }
    }, 300);
});

function getData(key) {
    return JSON.parse(localStorage.getItem(`ptitgame_${key}`)) || [];
}

function renderSlides() {
    const container = document.querySelector(".slider-wrapper");
    const dotsContainer = document.querySelector(".dots-container");
    if (!container) return;

    const data = getData("slides");
    container.innerHTML = "";
    if(dotsContainer) dotsContainer.innerHTML = "";

    data.forEach((slide, idx) => {
        container.innerHTML += `
            <div class="slide">
                <img src="${slide.img}" alt="${slide.title}">
                <div class="slide-content">
                    <span class="category">${slide.category}</span>
                    <h2>${slide.title}</h2>
                    <p>${slide.desc}</p>
                    <a href="${slide.link}" class="btn-read-more">Đọc Review</a>
                </div>
            </div>
        `;
        if(dotsContainer) {
            dotsContainer.innerHTML += `<span class="dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></span>`;
        }
    });
}

function renderReviews() {
    const container = document.querySelector(".game_list");
    if (!container) return;
    const data = getData("reviews");
    
    container.innerHTML = `<span class="cata"><a href="listgame.html#danh_gia_game">Đánh Giá Game /</a></span>`;
    data.forEach(item => {
        container.innerHTML += `
            <article class="post_item">
                <div class="thumb"><a href="${item.link}"><img src="${item.img}" alt=""></a></div>
                <span class="title"><a href="${item.link}">${item.title}</a></span>
            </article>
        `;
    });
}

function renderNews() {
    const leftContainer = document.querySelector(".news_left");
    const rightContainer = document.querySelector(".news_right");
    if (!leftContainer || !rightContainer) return;
    
    const data = getData("news");
    leftContainer.innerHTML = "";
    rightContainer.innerHTML = "";

    data.forEach(item => {
        if (item.type === "left") {
            leftContainer.innerHTML += `
                <article class="post_item_news">
                    <div class="thumb_3"><a href="${item.link}"><img src="${item.img}" alt=""></a></div>
                    <span class="title_3"><a href="${item.link}">${item.title}</a></span>
                </article>
            `;
        } else {
            rightContainer.innerHTML += `
                <article class="post_item_side">
                    <span class="title_side"><a href="${item.link}">${item.title}</a></span>
                </article>
            `;
        }
    });
}

function renderEvents() {
    const container = document.querySelector(".game_list_2"); // Ô chứa Sự kiện đầu tiên
    if (!container) return;
    const data = getData("events");
    
    container.innerHTML = `<span class="cata_2"><a href="listgame.html#eSports">Sự Kiện /</a></span>`;
    data.forEach(item => {
        container.innerHTML += `
            <article class="post_item_2">
                <div class="thumb_2"><a href="${item.link}"><img src="${item.img}" alt=""></a></div>
                <span class="title_2"><a href="${item.link}">${item.title}</a></span>
            </article>
        `;
    });
}

function renderGear() {
    // Tìm khung chứa gaming gear dựa vào chữ tiêu đề
    const headers = document.querySelectorAll(".cata");
    let container = null;
    headers.forEach(h => {
        if (h.textContent.includes("Gaming Gear")) {
            container = h.parentElement;
        }
    });
    if (!container) return;

    const data = getData("gear");
    container.innerHTML = `<span class="cata"><a href="listgame.html#gaming_gear">Đánh Giá Gaming Gear /</a></span>`;
    data.forEach(item => {
        container.innerHTML += `
            <article class="post_item">
                <div class="thumb"><a href="${item.link}"><img src="${item.img}" alt=""></a></div>
                <span class="title"><a href="${item.link}">${item.title}</a></span>
            </article>
        `;
    });
}

function renderAds() {
    const headers = document.querySelectorAll(".cata_2");
    let container = null;
    headers.forEach(h => {
        if (h.textContent.includes("Quảng Cáo")) {
            container = h.parentElement;
        }
    });
    if (!container) return;

    const data = getData("ads");
    container.innerHTML = `<span class="cata_2"><a href="#">Quảng Cáo /</a></span>`;
    data.forEach(item => {
        container.innerHTML += `
            <article class="post_item_2">
                <div class="thumb_2"><a href="${item.link}"><img src="${item.img}" alt=""></a></div>
                <span class="title_2"><a href="${item.link}">${item.title}</a></span>
            </article>
        `;
    });
}

function renderIntro() {
    const grid = document.querySelector(".intro_grid");
    if (!grid) return;
    const data = getData("intro");
    grid.innerHTML = "";

    // Render bài viết tiêu điểm lớn bên trái
    const featured = data.find(i => i.type === "featured");
    if (featured) {
        grid.innerHTML += `
            <article class="intro_feature_card">
                <div class="intro_thumb_wrapper feature_img_ratio">
                    <a href="${featured.link}"><img src="${featured.img}" alt="" class="intro_img"></a>
                    <span class="intro_badge purple"></span>
                </div>
                <h3 class="intro_title large"><a href="${featured.link}">${featured.title}</a></h3>
            </article>
        `;
    }

    // Render danh sách cột bên phải
    let subListHtml = `<div class="intro_sub_list">`;
    data.forEach(item => {
        if (item.type === "sub") {
            subListHtml += `
                <article class="intro_sub_card">
                    <div class="intro_thumb_wrapper sub_img_ratio">
                        <a href="${item.link}"><img src="${item.img}" alt="" class="intro_img"></a>
                    </div>
                    <div class="intro_sub_content">
                        <h4 class="intro_title small"><a href="${item.link}">${item.title}</a></h4>
                    </div>
                </article>
            `;
        }
    });
    subListHtml += `</div>`;
    grid.innerHTML += subListHtml;
}
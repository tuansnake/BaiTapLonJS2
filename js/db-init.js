// js/db-init.js

const defaultMockData = {
    slides: [
        { id: "s1", category: "RPG / Phiêu Lưu", title: "GTA VI GAME NHẬP VAI SỐ 1 THẾ GIỚI", desc: "Khám phá thế giới mở đầy mê hoặc với đồ họa đỉnh cao...", img: "https://images7.alphacoders.com/133/1335660.jpeg", link: "#" },
        { id: "s2", category: "RPG / Phiêu Lưu", title: "BLACK MYTH WUKONG: Bản cập nhật lớn có gì?", desc: "Quay trở lại tựa game với hàng loạt tính năng mới đáng giá...", img: "https://cdn.wccftech.com/wp-content/uploads/2024/06/Black-Myth_-Wukong_Key-Art-scaled.jpeg", link: "#" },
        { id: "s3", category: "Nhập vai", title: "COUNTER STRIKE 2: Tựa game bắn súng \"nóng\" nhất hiện nay", desc: "Trải nghiệm cảm giác bắn súng góc nhìn thứ nhất chân thực và kịch tính...", img: "https://www.gaming.net/wp-content/uploads/2023/03/Counter-Strike-2-1.jpg", link: "#" }
    ],
    reviews: [
        { id: "r1", title: "WWE 2K26 - Đánh Giá Game", img: "https://cdn.vietgame.asia/wp-content/uploads/20260331195410/wwe-2k26-danh-gia-game-2.jpg", link: "#" },
        { id: "r2", title: "John Carpenter's Toxic Commando - Đánh Giá Game", img: "https://cdn.vietgame.asia/wp-content/uploads/20260331113232/mu-luc-dia-vng-ky-niem-1-nam-ra-mat-voi-chuoi-su-kien-lon-7.jpg", link: "#" },
        { id: "r3", title: "1348 Ex Voto - Đánh Giá Game", img: "https://cdn.vietgame.asia/wp-content/uploads/20260317145659/1348-ex-voto-danh-gia-game.jpg", link: "#" }
    ],
    news: [
        { id: "n1", type: "left", title: "The Super Mario Galaxy Movie thu được 190 triệu USD chỉ trong 5 ngày tại Hoa Kỳ!", img: "https://th.bing.com/th/id/OIP.MxzNNepYJLMuDL49u3jPzwHaDt?w=313&h=175&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3", link: "#" },
        { id: "n2", type: "left", title: "Phim truyền hình Mass Effect sẽ thu hút cả những người không chơi game!", img: "https://cdn.vietgame.asia/wp-content/uploads/20260405060408/phim-truyen-hinh-mass-effect-se-thu-hut-ca-nhung-nguoi-khong-choi-game-tin-game.jpg", link: "#" },
        { id: "n3", type: "left", title: "Phim chuyển thể Elden Ring bị \"leak\" video hậu trường!", img: "https://cdn.vietgame.asia/wp-content/uploads/20260404193935/phim-chuyen-the-elden-ring-bi-leak-video-hau-truong-tin-game.jpg", link: "#" },
        { id: "n4", type: "left", title: "Lineage W sẽ được NCV Games phát hành tại Đông Nam Á", img: "https://cdn.vietgame.asia/wp-content/uploads/20260404154915/lineage-w-se-duoc-ncv-games-phat-hanh-tai-dong-nam-a-2.jpg", link: "#" },
        { id: "n5", type: "right", title: "Crimson Desert tung bản cập nhật 1.02, thêm ẩn mũ, sửa lỗi lớn – Tin Game", img: "", link: "#" },
        { id: "n6", type: "right", title: "Slay the Spire 2 đã bán được 5 triệu bản? – Tin Game", img: "", link: "#" },
        { id: "n7", type: "right", title: "State of Decay 3 công bố đợt chơi thử nghiệm Alpha! – Tin Game", img: "", link: "#" },
        { id: "n8", type: "right", title: "Jason Blundell thành lập MagicFractal! – Tin Game", img: "", link: "#" },
        { id: "n9", type: "right", title: "Nintendo bị bác bằng sáng chế “triệu hồi nhân vật chiến đấu” – Tin Game", img: "", link: "#" },
        { id: "n10", type: "right", title: "Lineage W mở fanpage tiếng Việt, chuẩn bị ra mắt Đông Nam Á – Tin Game", img: "", link: "#" }
    ],
    events: [
        { id: "e1", title: "11 Công bố đáng chú ý của Xbox Partner Preview 3/2026 - Sự Kiện Game", img: "https://cdn.vietgame.asia/wp-content/uploads/20260327055058/11-cong-bo-dang-chu-y-cua-xbox-partner-preview-3-2026-su-kien-game.jpg", link: "#" },
        { id: "e2", title: "Các đề cử của BAFTA Game Awards 2026 được công bố! - Sự Kiện Game", img: "https://cdn.vietgame.asia/wp-content/uploads/20260312235416/cac-de-cu-cua-bafta-game-awards-2026-duoc-cong-bo-su-kien-game.jpg", link: "#" },
        { id: "e3", title: "Sự Kiện Game 02-2026: Xbox thay đổi lớn!", img: "https://cdn.vietgame.asia/wp-content/uploads/20260306211457/su-kien-game-02-2026-xbox-thay-doi-lon.jpg", link: "#" },
        { id: "e4", title: "Tổng hợp kết quả DICE Awards 2026! - Sự Kiện Game", img: "https://cdn.vietgame.asia/wp-content/uploads/20260213210346/tong-hop-ket-qua-dice-awards-2026-su-kien-game.jpg", link: "#" }
    ],
    gear: [
        { id: "g1", title: "Razer Viper V4 Pro - Đánh Giá Gaming Gear", img: "https://cdn.vietgame.asia/wp-content/uploads/20260331010941/razer-viper-v4-pro-danh-gia-gaming-gear-8.jpg", link: "#" },
        { id: "g2", title: "Elgato Stream Deck Mini: Discord Edition - Đánh giá Gaming Gear", img: "https://cdn.vietgame.asia/wp-content/uploads/20260212002638/stream-deck-mini-danh-gia-gaming-gear.webp", link: "#" },
        { id: "g3", title: "Razer Raiju V3 Pro - Đánh Giá Gaming Gear", img: "https://cdn.vietgame.asia/wp-content/uploads/20260329103316/razer-raiju-v3-pro-danh-gia-gaming-gear-9.jpg", link: "#" }
    ],
    ads: [
        { id: "a1", title: "ASUS TUF Gaming F15 vs Lenovo LOQ: Lựa chọn nào tối ưu cho game thủ...", img: "https://cdn.vietgame.asia/wp-content/uploads/20241231110925/asus-tuf-gaming-f15-vs-lenovo-loq-lua-chon-nao-toi-uu-cho-game-thu-va-nguoi-dung-da-nang-cong-nghe-8.jpg", link: "#" },
        { id: "a2", title: "ROG Ally X và Legion Go: Đâu mới là máy chơi game cầm tay tốt nhất?", img: "https://cdn.vietgame.asia/wp-content/uploads/20241230094133/rog-ally-x-va-legion-go-dau-moi-la-may-choi-game-cam-tay-tot-nhat-cong-nghe-1.png", link: "#" },
        { id: "a3", title: "MIK, thương hiệu linh kiện máy tính chơi lớn, tặng ngay xe hơi VF3", img: "https://cdn.vietgame.asia/wp-content/uploads/20240518101334/mik-thuong-hieu-linh-kien-may-tinh-choi-lon-tang-ngay-xe-hoi-vf3-quang-cao-4.jpg", link: "#" },
        { id: "a4", title: "NVIDIA ưu ái Geforce RTX 4080 SUPER với driver mới tối ưu, nhiều cải tiến", img: "https://cdn.vietgame.asia/wp-content/uploads/20240313225528/nvidia-geforce-rtx-4080-super-driver-moi-cong-nghe.jpg", link: "#" }
    ],
    intro: [
        { id: "i1", type: "featured", title: "Chơi thử Tế Tử Đàn: Slay the Spire x Tower Defense? – Giới Thiệu Game", img: "https://cdn.vietgame.asia/wp-content/uploads/20250209150843/choi-thu-te-tu-dan-gioi-thieu-game-moi-8.jpg", link: "#" },
        { id: "i2", type: "sub", title: "Chơi thử Kunitsu-Gami: Path of the Goddess – Giới Thiệu Game", img: "https://cdn.vietgame.asia/wp-content/uploads/20240707174145/choi-thu-kunitsu-gami-path-of-the-goddess-gioi-thieu-game.jpg", link: "#" },
        { id: "i3", type: "sub", title: "Chơi thử Eiyuden Chronicle: Hundred Heroes – Giới Thiệu Game", img: "https://cdn.vietgame.asia/wp-content/uploads/20240317204548/choi-thu-eiyuden-chronicle-hundred-heroes-gioi-thieu-game-moi.jpg", link: "#" },
        { id: "i4", type: "sub", title: "Chơi thử Palworld: Pokémon kết hợp sinh tồn! – Giới Thiệu Game", img: "https://cdn.vietgame.asia/wp-content/uploads/20240126220626/choi-thu-palworld-gioi-thieu-game-moi.jpg", link: "#" }
    ]
};

// Thực hiện lưu trữ vào localStorage nếu chưa tồn tại bất kỳ key nào
Object.keys(defaultMockData).forEach(key => {
    const storageKey = `ptitgame_${key}`;
    if (!localStorage.getItem(storageKey)) {
        localStorage.setItem(storageKey, JSON.stringify(defaultMockData[key]));
    }
});
// ======================================
// 日めくりカレンダー
// script.js
// ======================================

// 今日の日付
let currentDate = new Date();

// 曜日
const week = [
    "日",
    "月",
    "火",
    "水",
    "木",
    "金",
    "土"
];

// ----------------------
// 2桁表示
// ----------------------
function zero(number) {
    return String(number).padStart(2, "0");
}

// ----------------------
// 日付表示
// ----------------------
function showDate() {

    const y = currentDate.getFullYear();
    const m = currentDate.getMonth() + 1;
    const d = currentDate.getDate();
    const w = week[currentDate.getDay()];

    document.getElementById("date").textContent =
        `${y}年${m}月${d}日（${w}）`;

}

// ----------------------
// 表示画像取得
// ----------------------
function getImagePath() {

    const month = zero(currentDate.getMonth() + 1);
    const day = zero(currentDate.getDate());

    const key = `${month}-${day}`;

    // special.js がある場合

function getImagePath() {

    const month = zero(currentDate.getMonth() + 1);
    const day = zero(currentDate.getDate());

    const key = `${month}-${day}`;

    // 特別画像を優先
    if (
        typeof specialImages !== "undefined" &&
        Object.prototype.hasOwnProperty.call(specialImages, key)
    ) {
        return specialImages[key];
    }

    // 通常画像
    return `images/${day}.png`;

}

    // 通常画像
    return `images/${day}.png`;

}

// ----------------------
// 画像表示
// ----------------------
function showImage() {

    const image = document.getElementById("calendarImage");

    image.src = getImagePath();

}

// ----------------------
// 画面更新
// ----------------------
function refresh() {

    showDate();

    showImage();

}

// ----------------------
// 前の日
// ----------------------
function previousDay() {

    currentDate.setDate(currentDate.getDate() - 1);

    refresh();

}

// ----------------------
// 次の日
// ----------------------
function nextDay() {

    currentDate.setDate(currentDate.getDate() + 1);

    refresh();

}

// ----------------------
// 今日
// ----------------------
function today() {

    currentDate = new Date();

    refresh();

}

// ----------------------
// ボタン設定
// ----------------------
function initializeButtons() {

    document
        .getElementById("prevButton")
        .addEventListener("click", previousDay);

    document
        .getElementById("nextButton")
        .addEventListener("click", nextDay);

    document
        .getElementById("todayButton")
        .addEventListener("click", today);

}

// ----------------------
// 起動
// ----------------------
window.onload = function () {

    initializeButtons();

    refresh();

};

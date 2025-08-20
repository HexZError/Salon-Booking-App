const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const bookBtn = document.getElementById("bookBtn");

hamburger.addEventListener("click", () => {
    menu.classList.toggle("active");
    bookBtn.classList.toggle("active");
});
// ==========================
// MOBILE NAVIGATION
// ==========================


const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation nav");


menuButton.addEventListener("click", () => {

    navigation.classList.toggle("active");

});
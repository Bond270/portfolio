// ==========================
// CUSTOM CURSOR INTERACTIONS
// ==========================


const cursor = document.querySelector(".custom-cursor");
const glow = document.querySelector(".cursor-glow");


document.addEventListener("mousemove", (event) => {


    cursor.style.left = event.clientX + "px";

    cursor.style.top = event.clientY + "px";


    glow.style.left = event.clientX + "px";

    glow.style.top = event.clientY + "px";


});



const interactiveElements = document.querySelectorAll(
    "a, button, .project-card, .skill-card, .creative-card"
);



interactiveElements.forEach(element => {


    element.addEventListener("mouseenter", () => {


        cursor.classList.add("cursor-active");

        glow.classList.add("glow-active");


    });



    element.addEventListener("mouseleave", () => {


        cursor.classList.remove("cursor-active");

        glow.classList.remove("glow-active");


    });


});
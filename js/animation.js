// ==========================
// SCROLL REVEAL ANIMATION
// ==========================


const revealElements = document.querySelectorAll(
    ".project-card, .skill-card, .creative-card, .timeline-card, .about-card, .contact-card"
);



const revealObserver = new IntersectionObserver(
    (entries) => {


        entries.forEach(entry => {


            if(entry.isIntersecting) {


                entry.target.classList.add(
                    "show"
                );


            }


        });


    },
    {
        threshold: 0.15
    }
);



revealElements.forEach(element => {


    element.classList.add(
        "hidden"
    );


    revealObserver.observe(
        element
    );


});
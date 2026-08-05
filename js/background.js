// ==========================
// INTERACTIVE BACKGROUND
// ==========================


const canvas = document.getElementById(
    "background-canvas"
);


const ctx = canvas.getContext("2d");


let particles = [];

let mouse = {

    x: null,

    y: null

};



function resizeCanvas() {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}


resizeCanvas();


window.addEventListener(
    "resize",
    resizeCanvas
);



window.addEventListener(
    "mousemove",
    (event) => {

        mouse.x = event.clientX;

        mouse.y = event.clientY;

    }
);



class Particle {


    constructor() {


        this.x =
        Math.random() * canvas.width;


        this.y =
        Math.random() * canvas.height;


        this.size =
        Math.random() * 2 + 1;


        this.speedX =
        Math.random() * 0.5 - 0.25;


        this.speedY =
        Math.random() * 0.5 - 0.25;


    }



    update() {


        this.x += this.speedX;

        this.y += this.speedY;



        if(
            this.x < 0 ||
            this.x > canvas.width
        ){

            this.speedX *= -1;

        }



        if(
            this.y < 0 ||
            this.y > canvas.height
        ){

            this.speedY *= -1;

        }


    }



    draw() {


        ctx.beginPath();


        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
        "rgba(255,0,150,0.5)";


        ctx.fill();


    }



}



function createParticles(){


    particles = [];


    for(
        let i = 0;
        i < 80;
        i++
    ){

        particles.push(
            new Particle()
        );

    }


}


createParticles();



function animate(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

        // Mouse lighting effect

    if(mouse.x && mouse.y){


        const gradient = ctx.createRadialGradient(

            mouse.x,
            mouse.y,
            0,

            mouse.x,
            mouse.y,
            150

        );


        gradient.addColorStop(
            0,
            "rgba(255,0,150,0.15)"
        );


        gradient.addColorStop(
            1,
            "rgba(0,0,0,0)"
        );


        ctx.fillStyle = gradient;


        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


    }



    particles.forEach(
        particle => {


            particle.update();

            particle.draw();


        }
    );



    requestAnimationFrame(
        animate
    );


}


animate();
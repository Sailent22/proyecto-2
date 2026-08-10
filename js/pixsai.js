/*==========================================================
                    PIXSAI ENGINE
==========================================================*/

const pixsai = document.getElementById("pixsai");
const bubble = document.getElementById("pixsai-bubble");


/*==========================================================
                    POSICIÓN DEL CURSOR
==========================================================*/

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let x = mouseX;
let y = 120;

let seguirMouse = false;


/*==========================================================
                    MOVIMIENTO DEL CURSOR
==========================================================*/

document.addEventListener("mousemove", (e) => {

    if (seguirMouse) {

        mouseX = e.clientX;
        mouseY = e.clientY;

    }

});


/*==========================================================
                    PARTÍCULAS
==========================================================*/

function crearParticula() {

    const pixel = document.createElement("div");

    pixel.className = "pixel";


    /* Posición inicial de la partícula */

    pixel.style.left = (x + 35 + (Math.random() * 20 - 10)) + "px";

    pixel.style.top = (y + 35 + (Math.random() * 20 - 10)) + "px";


    /* Variación de tamaño */

    const tamaño = Math.random() * 5 + 4;

    pixel.style.width = tamaño + "px";

    pixel.style.height = tamaño + "px";


    /* Variación de movimiento */

    const movimientoX = Math.random() * 30 - 15;

    const movimientoY = Math.random() * 30 - 5;


    pixel.style.setProperty(
        "--movimiento-x",
        movimientoX + "px"
    );

    pixel.style.setProperty(
        "--movimiento-y",
        movimientoY + "px"
    );


    document.body.appendChild(pixel);


    /* Eliminar después de la animación */

    setTimeout(() => {

        pixel.remove();

    }, 800);

}


/*==========================================================
                GENERADOR DE PARTÍCULAS
==========================================================*/

let contadorParticulas = 0;

function generarRastro() {

    if (!seguirMouse) return;


    contadorParticulas++;


    /*
        Generamos una partícula cada
        cierto número de frames.
    */

    if (contadorParticulas % 3 === 0) {

        crearParticula();

    }

}


/*==========================================================
                    ANIMACIÓN PIXSAI
==========================================================*/

function animar() {

    x += (mouseX - x) * 0.12;

    y += (mouseY - y) * 0.12;


    pixsai.style.left = x + "px";

    pixsai.style.top = y + "px";


    /* Crear rastro */

    generarRastro();


    requestAnimationFrame(animar);

}

animar();


/*==========================================================
                    MENSAJES
==========================================================*/

function mensaje(texto) {

    bubble.innerHTML = texto;

    bubble.classList.add("mostrar");

}


function ocultarMensaje() {

    bubble.classList.remove("mostrar");

}


/*==========================================================
                    ESPERA
==========================================================*/

async function esperar(ms) {

    return new Promise(resolve => setTimeout(resolve, ms));

}


/*==========================================================
                    INTRODUCCIÓN
==========================================================*/

async function intro() {

    /*
        Pixsai aparece directamente
        y se presenta.
    */

    mouseX = window.innerWidth / 2;

    mouseY = 120;


    await esperar(1000);


    mensaje(
        "¡Hola! Soy Pixsai.<br>" +
        "Te acompañaré durante el recorrido."
    );


    await esperar(3500);


    ocultarMensaje();


    /*
        Ahora comienza a seguir
        inmediatamente al cursor.
    */

    seguirMouse = true;

}


intro();

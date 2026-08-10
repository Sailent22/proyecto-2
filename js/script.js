/*==========================================================
                    PORTAFOLIO PIXSAI
==========================================================*/

/*==========================================================
                VARIABLES GENERALES
==========================================================*/

//====================
// PANEL IZQUIERDO
//====================

const btnInvestigacion = document.getElementById("btnInvestigacion");
const btnCreacionPersonaje = document.getElementById("btnCreacionPersonaje");
const btnConceptoGrafico = document.getElementById("btnConceptoGrafico");
const btnIdea = document.getElementById("btnIdea");
const btnSketch = document.getElementById("btnSketch");
const btnWireframe = document.getElementById("btnWireframe");
const btnMockups = document.getElementById("btnMockups");
const btnPrototipo = document.getElementById("btnPrototipo");



//====================
// PANEL CENTRAL
//====================

const tituloContenido = document.getElementById("tituloContenido");
const subtituloContenido = document.getElementById("subtituloContenido");

const pantallaInicio = document.getElementById("pantallaInicio");

const visorPDF = document.getElementById("visorPDF");
const visorImagen = document.getElementById("visorImagen");


//====================
// PANEL DERECHO
//====================

const fase1 = document.getElementById("fase1");
const fase2 = document.getElementById("fase2");
const fase3 = document.getElementById("fase3");
const fase4 = document.getElementById("fase4");
const fase5 = document.getElementById("fase5");
const fase6 = document.getElementById("fase6");


//====================
// POPUP
//====================

const popup = document.getElementById("popupFase");

const tituloPopup = document.getElementById("tituloPopup");

const textoPopup = document.getElementById("textoPopup");

const cerrarPopup = document.getElementById("cerrarPopup");


//====================
// PIXSAI
//====================

// Estas funciones ya existen en pixsai.js.
// Aquí únicamente las utilizaremos.


//====================
// RUTAS DEL PROYECTO
//====================

const rutas = {

    Investigacion: "documentos/pdf/Investigacion.pdf",

    CreacionDePersonaje: "documentos/pdf/CreaciondePersonaje.pdf",

    ConceptoGrafico: "documentos/pdf/Conceptografico.pdf",

    Idea: "documentos/imagenes/idea.jpeg",

    Sketch: "documentos/imagenes/Sketch.jpeg",

    Wireframe: "documentos/imagenes/wireframe.jpeg",

    Mockups: "documentos/imagenes/mockup.jpeg",

    Prototipo: "documentos/imagenes/prototipo.jpeg",

};
/*==========================================================
            OCULTAR TODOS LOS VISORES
==========================================================*/

function ocultarTodo() {

    pantallaInicio.style.display = "none";

    visorPDF.style.display = "none";

    visorImagen.style.display = "none";
}
/*==========================================================
                MOSTRAR PDF
==========================================================*/

function mostrarPDF(titulo, subtitulo, archivo) {

    ocultarTodo();

    tituloContenido.textContent = titulo;

    subtituloContenido.textContent = subtitulo;

    visorPDF.src = archivo;

    visorPDF.style.display = "block";
}

/*==========================================================
                MOSTRAR IMAGEN
==========================================================*/

function mostrarImagen(titulo, subtitulo, archivo) {

    ocultarTodo();

    tituloContenido.textContent = titulo;

    subtituloContenido.textContent = subtitulo;

    visorImagen.src = archivo;

    visorImagen.style.display = "block";

}

/*==========================================================
                    BOTONES MENÚ
==========================================================*/

btnInvestigacion.addEventListener("click", () => {

    mostrarPDF(
        "INVESTIGACIÓN",
        "Documento de investigación.",
        rutas.Investigacion
    );

});


btnCreacionPersonaje.addEventListener("click", () => {

    mostrarPDF(
        "CREACIÓN DE PERSONAJE",
        "Documento creación de personaje.",
        rutas.CreacionDePersonaje
    );

});


btnConceptoGrafico.addEventListener("click", () => {

    mostrarPDF(
        "CONCEPTO GRÁFICO",
        "Documento concepto gráfico.",
        rutas.ConceptoGrafico
    );

});

btnIdea.addEventListener("click", () => {

    mostrarImagen(
        "Idea",
        "Documento idea.",
        rutas.Idea
    );

});

btnSketch.addEventListener("click", () => {

    mostrarImagen(
        "SKETCH",
        "Documento sketch.",
        rutas.Sketch
    );

});


btnWireframe.addEventListener("click", () => {

    mostrarImagen(
        "WIREFRAME",
        "Bocetos.",
        rutas.Wireframe
    );

});


btnMockups.addEventListener("click", () => {

    mostrarImagen(
        "MOCKUPS",
        "Mockups.",
        rutas.Mockups
    );

});


btnPrototipo.addEventListener("click", () => {

    mostrarImagen(
        "PROTOTIPO",
        "Prototipo final.",
        rutas.Prototipo
    );

});


//==========================================================
//              PANEL DERECHO
//==========================================================

/*==========================================================
                    INFORMACIÓN FASES
==========================================================*/

const fases = {

    1: {
        titulo: "RECOLECCIÓN DE INFORMACIÓN",
        texto: "En esta etapa se recopilaron datos relevantes sobre el proyecto, el público objetivo y la competencia. La información obtenida permitió identificar necesidades, oportunidades y establecer una base sólida para el desarrollo de la propuesta gráfica."
    },

    2: {
        titulo: "EXPLORACIÓN VISUAL",
        texto: "Durante la exploración visual se analizaron referentes gráficos, tendencias de diseño, estilos, paletas de color y recursos visuales. Esta investigación permitió definir una dirección estética coherente con la identidad y los objetivos del proyecto."
    },

    3: {
        titulo: "CONCEPTO GRÁFICO",
        texto: "En el concepto gráfico se definió la identidad visual del proyecto, integrando colores, tipografías, formas y elementos gráficos que representan su personalidad. Esta etapa estableció la línea creativa que guió el desarrollo de todas las piezas visuales"
    },

    4: {
        titulo: "IDEA",
        texto: "La idea surgió a partir del análisis y la investigación realizada, proponiendo una solución creativa que responde a las necesidades del proyecto. Su objetivo es comunicar el mensaje de manera clara, atractiva y funcional para el público objetivo.."
    },

    5: {
        titulo: "POSTPRODUCCIÓN",
        texto: "En la etapa de postproducción se realizaron los ajustes finales al diseño, corrigiendo detalles visuales, optimizando los recursos gráficos y verificando la calidad del proyecto para garantizar un resultado profesional y coherente."
    },

    6: {
        titulo: "PRODUCCIÓN",
        texto: "El resultado final integra todas las etapas del proceso creativo en una propuesta visual sólida, funcional y coherente. El proyecto refleja la identidad de la marca y cumple los objetivos planteados, ofreciendo una experiencia atractiva y profesional."
    }

};

//==========================================================
//              MOSTRAR POP UP
//==========================================================
function abrirPopup(numero) {

    tituloPopup.textContent = fases[numero].titulo;

    textoPopup.textContent = fases[numero].texto;

    popup.style.display = "block";

}

//==========================================================
//              EVENTOS BOTONES FASES
//==========================================================

fase1.addEventListener("click", () => abrirPopup(1));

fase2.addEventListener("click", () => abrirPopup(2));

fase3.addEventListener("click", () => abrirPopup(3));

fase4.addEventListener("click", () => abrirPopup(4));

fase5.addEventListener("click", () => abrirPopup(5));

fase6.addEventListener("click", () => abrirPopup(6));

//==========================================================
//              CERRAR POP UP
//==========================================================
cerrarPopup.addEventListener("click", () => {

    popup.style.display = "none";

});

//==========================================================
//              INICIALIZACIÓN
//==========================================================

console.log("✔ Script.js cargado correctamente");

/*==========================================================
                    INICIO
==========================================================*/

ocultarTodo();

pantallaInicio.style.display = "flex";

popup.style.display = "none";
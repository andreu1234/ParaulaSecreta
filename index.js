// --- CONFIGURACIÓ BÀSICA ---

// Llista de paraules originals possibles

// Variables que guardaran l'estat actual
let paraulaOriginal = "hola"; // ex: "hola"
let paraulaXifrada = "";  // ex: "H0l4*"

// Referències al DOM
const spanCodiXifrat = document.getElementById("codiXifrat");
const inputParaulaSecreta = document.getElementById("paraulaSecreta");
const btnComprova = document.getElementById("btnComprova");
const btnNouCodi = document.getElementById("btnNouCodi");
const missatge = document.getElementById("missatge");
const zonaPrivada = document.getElementById("zonaPrivada");


// OBLIGATORI: Xifra una paraula segons unes regles inventades
function xifraParaula(paraula) {
    
}


// OBLIGATORI: Comprova si l'usuari pot accedir
function comprovaAcces() {
    const respostaUsuari = inputParaulaSecreta.value.trim();

}

// OPCIONAL: Inicialitza una nova paraula aleatòria quan carrega
function generaNouCodi() {
}

// OPCIONAL: Mostra missatge al paràgraf corresponent
function mostraMissatge(text, tipus) {
    missatge.textContent = text;
    missatge.classList.remove("error", "ok");

    if (tipus === "error") {
        missatge.classList.add("error");
    } else if (tipus === "ok") {
        missatge.classList.add("ok");
    }
}

// Quan la pàgina carregui, generem un primer codi
window.addEventListener("DOMContentLoaded", generaNouCodi);

// Botó "Comprova accés"
btnComprova.addEventListener("click", comprovaAcces);

// Botó "Nou codi"
btnNouCodi.addEventListener("click", generaNouCodi);

// Permetre prémer Enter dins l'input per comprovar
inputParaulaSecreta.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        comprovaAcces();
    }
});
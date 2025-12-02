// --- CONFIGURACIÓ BÀSICA ---

// Llista de paraules originals possibles
const paraulesOriginals = ["hola", "intranet", "robot", "classe", "javascript"];

// Variables que guardaran l'estat actual
let paraulaOriginal = ""; // ex: "hola"
let paraulaXifrada = "";  // ex: "H0l4*"

// Referències al DOM
const spanCodiXifrat = document.getElementById("codiXifrat");
const inputParaulaSecreta = document.getElementById("paraulaSecreta");
const btnComprova = document.getElementById("btnComprova");
const btnNouCodi = document.getElementById("btnNouCodi");
const missatge = document.getElementById("missatge");
const zonaPrivada = document.getElementById("zonaPrivada");

// --- FUNCIONS PRINCIPALS ---

// Tria una paraula aleatòria de l'array
function triaParaulaAleatoria() {
    const index = Math.floor(Math.random() * paraulesOriginals.length);
    return paraulesOriginals[index];
}

// Xifra una paraula segons unes regles inventades
function xifraParaula(paraula) {
    /*
      EXEMPLE DE XIFRAT PER A EXPLICAR ALS ALUMNES
      -------------------------------------------
      Paraula original: "hola"

      1) Substituir vocals per números:
         a -> 4, e -> 3, i -> 1, o -> 0, u -> 7

         "hola" -> "h0l4"

      2) Convertir la primera lletra a majúscula:
         "h0l4" -> "H0l4"

      3) Afegir un símbol al final:
         "H0l4" -> "H0l4*"

      Resultat final xifrat: "H0l4*"
    */

    const mapaVocals = {
        "a": "4",
        "e": "3",
        "i": "1",
        "o": "0",
        "u": "7"
    };

    let resultat = "";

    // 1) Substituïm les vocals per números
    for (let i = 0; i < paraula.length; i++) {
        const lletra = paraula[i].toLowerCase();
        if (mapaVocals[lletra]) {
            resultat += mapaVocals[lletra]; // ex: 'a' -> '4'
        } else {
            resultat += paraula[i]; // es deixa igual
        }
    }

    // 2) Convertim la primera lletra a majúscula (si existeix)
    if (resultat.length > 0) {
        resultat = resultat[0].toUpperCase() + resultat.slice(1);
    }

    // 3) Afegim un símbol al final per "complicar-ho"
    resultat += "*";

    return resultat;
}

// Inicialitza un nou codi xifrat
function generaNouCodi() {
    // Triem una paraula original
    paraulaOriginal = triaParaulaAleatoria();

    // La xifrem amb el nostre sistema
    paraulaXifrada = xifraParaula(paraulaOriginal);

    // Actualitzem el DOM
    spanCodiXifrat.textContent = paraulaXifrada;

    // Netejar estat de la UI
    inputParaulaSecreta.value = "";
    mostraMissatge("", "");
    zonaPrivada.style.display = "none";

    // Per al professor: pots descomentar això per veure la paraula original a la consola
    // console.log("DEBUG - Paraula original:", paraulaOriginal);
}

// Mostra missatge al paràgraf corresponent
function mostraMissatge(text, tipus) {
    missatge.textContent = text;
    missatge.classList.remove("error", "ok");

    if (tipus === "error") {
        missatge.classList.add("error");
    } else if (tipus === "ok") {
        missatge.classList.add("ok");
    }
}

// Comprova si l'usuari pot accedir
function comprovaAcces() {
    const respostaUsuari = inputParaulaSecreta.value.trim();

    // Comprovació 1: el camp està buit?
    if (respostaUsuari === "") {
        mostraMissatge("Introdueix una paraula per desxifrar el codi.", "error");
        zonaPrivada.style.display = "none";
        return;
    }

    // Comprovació 2: la resposta coincideix amb la paraula original?
    if (respostaUsuari === paraulaOriginal) {
        mostraMissatge("Accés permès. Benvingut/da!", "ok");
        zonaPrivada.style.display = "block";
    } else {
        mostraMissatge("Paraula incorrecta. Torna-ho a intentar.", "error");
        zonaPrivada.style.display = "none";
    }
}

// --- ESDEVENIMENTS ---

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
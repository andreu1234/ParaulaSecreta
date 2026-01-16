// Variables que guardaran l'estat actual
let paraulaOriginal = ''
let paraulaXifrada = ''

// Referències al DOM
const spanCodiXifrat = document.getElementById("codiXifrat");
const inputParaulaSecreta = document.getElementById("paraulaSecreta");
const btnComprova = document.getElementById("btnComprova");
const btnNouCodi = document.getElementById("btnNouCodi");
const missatge = document.getElementById("missatge");
const zonaPrivada = document.getElementById("zonaPrivada");

// XIFAR PARAULA
function xifraParaula () {
    calcularSecreta()

    paraulaXifrada = paraulaOriginal
    Punts(paraulaXifrada);
    canviarXLletres('P', '?', 1)
    canviarXLletres('M', '^^',2)
    canviarXLletres('B', 'β', 2)
    canviarXLletres('F', '∫', 1)
    canviarXLletres('E', '€', 2)
    canviarXLletres('H', '#', 1)
    canviarXLletres('I', '!', 1)
    canviarXLletres('J', ']', 1)
    canviarXLletres('Q', 'φ', 1)
    canviarXLletres('S', '$', 2)
    canviarXLletres('T', '†', 1)
    canviarXLletres('V', '√', 1)
    canviarXLletres('W', 'ω', 1)
    canviarXLletres('U', 'V', 3)
    canviarXLletres('Y', '¥', 1)
    canviarXLletres('A', '@', 10)
    canviarXLletres('O', '0', 2)
    Guio(paraulaXifrada);
    EstilCodi(paraulaXifrada)
    girar(paraulaXifrada)
    console.log(paraulaXifrada)
    spanCodiXifrat.innerText = paraulaXifrada;


}

//COMPROVAR L'ACCES
function comprovaAcces() {
    let resposta = document.getElementById('paraulaSecreta').value
    console.log(resposta, paraulaOriginal);
        if (resposta.toLowerCase() === paraulaOriginal.toLowerCase()) {
            mostraMissatge('MOLT BE TITO', 'ok')
        }
        else {mostraMissatge('MOLT MALAMENT TITO', 'error')}
}

//TOTES LES PARAULES QUE PODEN SORTIR
const paraulesCandidates = ['Dema pot ser', 'Humor involuntari', 'Cafe obligatori', 'cervessa amb ma', 'pensar cansa',
'araujo vete ya', 'no puc', 'estas trebucat', 'que dius perdius', 'tenc xubec', 'no ho adivinaras',
'ets ben curt', 'estas fet pols', 'Arbeola cono quedate', 'quin pinyol', 'com un carrater', 'vaja pesta fas', 'quin xorrac',
'poc verossimil', 'que es meuca?', 'fumata blanca', 'fumata negra']

//CALUCAR LA PARAULA QUE SORTIRÀ
function calcularSecreta() {
    numAleatori = Math.floor(Math.random() * paraulesCandidates.length);
    paraulaOriginal = paraulesCandidates[numAleatori]
    let posicioElement = paraulesCandidates.indexOf(secreta)
    console.log(posicioElement)
    paraulesCandidates.splice(posicioElement, 1);
}

//MOSTRAR LA PARAULA CALCULADA
let secreta = ''
calcularSecreta()

//MOSTRAR MISATGE D'ERROR O D'ENCERT
function mostraMissatge(text, tipus) {
    missatge.textContent = text;
    missatge.classList.remove("error", "ok");

    if (tipus === "error") {
        missatge.classList.add("error");
    } else if (tipus === "ok") {
        missatge.classList.add("ok");
    }
}

//BOTO PER GENERAR I MOSTRAR UN NOU CODI
function generaNouCodi() {
    paraulaXifrada = ''
    calcularSecreta()
    spanCodiXifrat.innerText = paraulaOriginal
    inputParaulaSecreta.value = ''
    missatge.innerHTML = ''
    console.log(paraulaOriginal)
    xifraParaula()
}

//CUANT PITGES 'ENTER' COMPROVA L'ACCES
inputParaulaSecreta.addEventListener("keydown",
    function (event) {
    if (event.key === 'Enter') {
        comprovaAcces();
    }
});











//CANVIAR LLETRES PER ALTRES LLETRES (MODIFICABLE I BEN FET)
function canviarXLletres(inical, final, repeticions) {
    paraulaXifrada = paraulaXifrada.toUpperCase();
    let novaParaulaXifrada = ''
    let coincidencies = 0;
    for (let i = 0; i < paraulaXifrada.length; i++) {
        if (paraulaXifrada.charAt(i) === inical && coincidencies<repeticions ){
            novaParaulaXifrada += final
            coincidencies++
        } else {
            novaParaulaXifrada += paraulaXifrada.charAt(i)
        }
    }
    paraulaXifrada = novaParaulaXifrada;
}

//A PRINCIPI DE LA PARAULA POSA UN '<' I AL FINAL UN '/>'
function EstilCodi(p) {
    paraulaXifrada = '<' + p + '/>'
}

//POSAR PUNTS ENTRE LLETRES A LA PRIMERA PARAULA
function Punts(p) {
    let solucio = ''
    let trobat =false
    for (let i = 0; i < paraulaXifrada.length; i++) {
        if (p.charAt(i)===' '){
            trobat = true
        }
        if (trobat === false) {
            solucio +=  p.charAt(i) + '.'
        }else{
            solucio += p.charAt(i)
        }
    }
paraulaXifrada = solucio
}

//SUSTITUIR ESPAI PER GUIÓ
function Guio(paraula) {
    paraulaXifrada = paraula.replace(/\s/g, '-');
}

//GIRAR LA PRIMERA PARAULA
function girar(text) {
    let solucio = ''
    for (let i = 0; i < text.length; i++) {
        solucio += text.charAt(text.length - 1 - i)
    }
    paraulaXifrada = solucio
}





















































































xifraParaula()
































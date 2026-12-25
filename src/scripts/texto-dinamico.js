const palavra = document.querySelector("#palavra-dinamica");
const frase = document.querySelector("#frase-dinamica");

// PALAVRAS DO TÍTULO
const palavras = [
  "Evolução",
  "Força",
  "Serenidade",
  "Essência"
];

// FRASES MENORES
const frases = [
  "na sua casa",
  "durante sua viagem",
  "com toda comodidade"
];

let indicePalavra = 0;
let indiceFrase = 0;

function trocarTexto(elemento, lista, indiceAtual, callback) {
  elemento.classList.add("saindo");

  setTimeout(() => {
    const novoIndice = (indiceAtual + 1) % lista.length;

    elemento.textContent = lista[novoIndice];
    elemento.classList.remove("saindo");

    callback(novoIndice);
  }, 400);
}

// TROCA O TÍTULO
if (palavra) {
  setInterval(() => {
    trocarTexto(palavra, palavras, indicePalavra, (novoIndice) => {
      indicePalavra = novoIndice;
    });
  }, 3000);
}

// TROCA A FRASE MENOR
if (frase) {
  setInterval(() => {
    trocarTexto(frase, frases, indiceFrase, (novoIndice) => {
      indiceFrase = novoIndice;
    });
  }, 3500);
}
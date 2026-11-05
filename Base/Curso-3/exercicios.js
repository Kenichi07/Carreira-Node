for (let i = 1; i <= 30; i++) {
  const numero = Math.floor(Math.random() * (50 - 1 + 1) + 1);
  if (numero === 15) {
    console.log(`${numero} é ${i} tentativas`);
    break;
  }
}

let contador = 0;

for (let i = 1; i <= 30; i++) {
  const numero = Math.floor(Math.random() * (50 - 1 + 1) + 1);
  if (numero % 5 === 0) {
    continue;
  }
  contador++;
}

console.log(contador);

const numeroSecreto = 8;
let numeroAleatorio = 0;
let tentativas = 0;

while (numeroSecreto !== numeroAleatorio) {
  numeroAleatorio = Math.floor(Math.random() * (50 - 1 + 1) + 1);
  tentativas++;
}

console.log(`Adivinhou em ${tentativas} tentativas.`);

let numeroRandom = 0;

do {
  numeroRandom = Math.floor(Math.random() * (50 - 1 + 1) + 1);
} while (numeroRandom % 2 !== 0);

console.log(numeroRandom);

const texto = "alura";
// const texto = "arara";
// const texto = "luz azul";

let textoInvertido = "";

for (let i = texto.length - 1; i >= 0; i--) {
  textoInvertido += texto[i];
}

const result =
  texto === textoInvertido
    ? `${texto} é um palíndromo`
    : `${texto} não é um palíndromo`;

console.log(result);

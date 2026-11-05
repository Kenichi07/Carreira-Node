const numeroFinal1 = 5;

for (let i = 1; i <= numeroFinal1; i++) {
  console.log(i);
}

for (let i = 10; i >= 0; i--) {
  console.log(i);
}
console.log("Lançar!");

const numeroFinal = 10;

for (let i = 1; i <= numeroFinal; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

const senha = "seguranç@2025";

for (let i = 0; i < senha.length; i++) {
  console.log(`Caractere ${i + 1}: ${senha[i]}`);
}

const entradas = ["Ana", "Bruno", "Carla", "fim", "Daniel"];
let i = 0;

while (entradas[i] !== "fim") {
  console.log("Nome:", entradas[i]);
  i++;
}

for (let i = 1; i <= 20; i++) {
  if (i === 10) {
    console.log("Número proibido encontrado! Encerrando...");
    break;
  }
  console.log(i);
}

const totalDias = 10;
let dia = 1;
let economia = 0;

do {
  economia += dia;
  dia++;
} while (dia <= totalDias);

console.log(`Total economizado: R$ ${economia}`);

const tempoMinimo = 5;
const temperaturaIdealAlcancadaEm = 3;

let segundos = 0;

do {
  segundos++;
  console.log(`Aquecendo... segundo ${segundos}`);

  if (segundos === temperaturaIdealAlcancadaEm) {
    console.log("Temperatura ideal atingida.");
  }
} while (segundos < tempoMinimo);

console.log(`Tempo total de aquecimento: ${segundos} segundos`);

const caixas = [12, -1, 8, 0, -5, 3, 7, 14];
let processadas = 0;

for (let i = 0; i < caixas.length; i++) {
  let valor = caixas[i];

  if (valor < 0) {
    console.log("Caixa danificada, ignorada.");
    continue;
  }

  console.log(`Caixa processada: ${valor}`);
  processadas++;

  if (processadas === 5) {
    console.log("Limite de caixas processadas atingido!");
    break;
  }
}

const tentativas = ["1234", "admin", "secreto"];
const senhaCorreta = "secreto";

let j = 0;
let acessoLiberado = false;

while (j < tentativas.length && j < 3) {
  if (tentativas[j] === senhaCorreta) {
    console.log("Acesso permitido!");
    acessoLiberado = true;
    break;
  } else {
    console.log(`Tentativa ${j + 1} inválida.`);
  }
  j++;
}

if (!acessoLiberado) {
  console.log("Acesso bloqueado. Número máximo de tentativas atingido.");
}

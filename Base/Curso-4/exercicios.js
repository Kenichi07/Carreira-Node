function calcularPotencia(num, pow) {
  let resultado = 1;
  for (let i = 0; i < pow; i++) {
    resultado *= num;
  }
  return resultado;
}

console.log(calcularPotencia(4, 3));
console.log(calcularPotencia(5, 5));

const fatorial = function f(num) {
  if (num === 0 || num === 1) return 1;
  return num * f(num - 1);
};

console.log(fatorial(5));

const calculaJuros = (valor, juros, tempo) => {
  let taxaJuros = juros / 100 + 1;
  return valor * Math.pow(taxaJuros, tempo);
};

console.log(calculaJuros(1000, 5, 2));

function soma(a, b) {
  return a + b;
}

function multiplica(a, b) {
  return a * b;
}

function calcula(fnOperacao, a, b) {
  return fnOperacao(a, b);
}

console.log(calcula(soma, 5, 5));
console.log(calcula(multiplica, 5, 5));

const userId = "4545656";
const avisaUsuario = (userId) =>
  console.log(`Sessão de ${userId} está inativa.`);

setTimeout(avisaUsuario, 2000, userId);
setTimeout(
  (userId) => console.log(`Sessão de ${userId} está inativa.`),
  4000,
  userId,
);

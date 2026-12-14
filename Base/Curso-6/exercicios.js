const pessoa = {
  nome: "Roberta R",
  nascimento: "2020-01-01",
  cpf: "23445667889",
  pontuacao: 4576,
  trofeus: ["speedrunner", "indie"],
};

console.log(pessoa.nome);
console.log(pessoa.trofeus[1]);

delete pessoa.cpf;

console.log(pessoa);

function exibeTrofeus(listaTrofeus) {
  for (const trofeu of listaTrofeus) {
    console.log(`Tem o trofeu ${trofeu}`);
  }
}

exibeTrofeus(pessoa.trofeus);

// adicione ao obj um método para calcular a idade da pessoa e retornar o valor no terminal como string.

const user = {
  nome: "Roberta R",
  nascimento: "1996-01-01",
  cpf: "23445667889",
  pontuacao: 4576,
  trofeus: ["speedrunner", "indie"],
};

user.calculaIdade = function calculaIdade() {
  const anoNasc = parseInt(this.nascimento.slice(0, 4));
  const idade = new Date().getFullYear() - anoNasc;

  console.log(`A idade e ${idade}`);
};

user.calculaIdade();

console.log(user);

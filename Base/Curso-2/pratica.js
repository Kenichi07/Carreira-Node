const idade1 = 20;

if (idade1 >= 18) {
  console.log("Acesso permitido.");
} else {
  console.log("Acesso negado.");
}

const temperatura = 22;

if (temperatura < 15) {
  console.log("Frio");
} else if (temperatura >= 15 && temperatura <= 25) {
  console.log("Agradável");
} else {
  console.log("Quente");
}

const idade = 15;

if (idade < 12) {
  console.log("Infantil");
} else if (idade >= 12 && idade < 18) {
  console.log("Juvenil");
} else {
  console.log("Adulto");
}

const diaSemana = 6;

if (diaSemana === 6 || diaSemana === 0) {
  console.log("A loja está aberta em horário especial: 10h às 14h.");
} else {
  console.log("A loja está aberta no horário normal: 9h às 18h.");
}

const usuario = "admin";

const mensagem =
  usuario === "admin" ? "Login bem-sucedido!" : "Usuário inválido.";

console.log(mensagem);

const fruta = "maçã";

if (fruta !== "laranja" && fruta !== "abacaxi") {
  console.log("Fruta incompatível para a receita.");
} else {
  console.log("Fruta compatível para a receita.");
}

const carrinhoVazio = false;

if (!carrinhoVazio) {
  console.log("Compra finalizada com sucesso!");
} else {
  console.log("Não é possível finalizar a compra: carrinho vazio.");
}

const status = "aprovado";

switch (status) {
  case "pendente":
    console.log("Pagamento pendente.");
    break;
  case "aprovado":
    console.log("Pagamento aprovado.");
    break;
  case "recusado":
    console.log("Pagamento recusado.");
    break;
  default:
    console.log("Status inválido.");
    break;
}

const pontos = 60;
const vidas = 1;

if (pontos > 50 && vidas > 0) {
  console.log("Próximo nível liberado!");
} else {
  console.log("Não pode avançar para o próximo nível.");
}

const bateria = 10;

const statusBateria =
  bateria < 20 ? "Crítica" : bateria <= 80 ? "Moderada" : "Cheia";

console.log(statusBateria);

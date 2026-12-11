//PRIMEIRA QUESTÃO

const nome = "Ana";
const idade = 16;
const matricula = true;
const endereco = null;

console.log(nome);
console.log(idade);
console.log(matricula);
console.log(endereco);

console.log("Tipos:")
console.log(typeof nome);
console.log(typeof idade);
console.log(typeof matricula);



//SEGUNDA QUESTÃO
console.log("\n\n");

const estoqueInicial = 30;
const venda = 8;
const recebimento = 15;


const posVenda = estoqueInicial - venda;
const estoqueFinal = posVenda + recebimento;


console.log("Estoque inicial:", estoqueInicial);
console.log("Estoque final:", posVenda);
console.log("Após a venda:", estoqueFinal);



//TERCEIRA QUESTÃO
console.log("\n\n");

const precoCaderno = 12;
const precoCaneta = 2;
const desconto = 4;
const pessoas = 2;

const qtdCadernos = 4;
const qtdCanetas = 3;

const totalAntesDesconto = (precoCaderno * qtdCadernos) + (precoCaneta + qtdCanetas);
const valorFinal = totalAntesDesconto - desconto;
const valorPorPessoa = valorFinal / pessoas;

console.log("Total antes do desconto:", totalAntesDesconto);
console.log("Valor final:", valorFinal);
console.log("Cada pessoa paga:", valorPorPessoa);



//QUARTA QUESTÃO
console.log("\n\n");

let idade2 = 18;

console.log("Maior ou igual a 18:", idade2 >= 18);
console.log("Exatamente igual a 18:", idade2 === 18);
console.log("Diferente de 20:", idade2 !== 20);

idade2 = 20;

console.log("Maior ou igual a 18:", idade2 >= 18);
console.log("Exatamente igual a 18:", idade2 === 18);
console.log("Diferente de 20:", idade2 !== 20);



//QUINTA QUESTÃO
console.log("\n\n");

let nota = 6.9;
if (nota >= 7){
    console.log("Aluno aprovado");
} else {
    console.log("Aluno em recuperação");
}

nota = 7;
if (nota >= 7){
    console.log("Aluno aprovado");
} else {
    console.log("Aluno em recuperação");
}

nota = 8;
if (nota >= 7){
    console.log("Aluno aprovado");
} else {
    console.log("Aluno em recuperação");
}



//SEXTA QUESTÃO
console.log("\n\n");

const frete = 15;
let valorCompra = 99;

if (valorCompra >= 100) {
    console.log("Frete = R$0");
    console.log("Total = ", valorCompra);
} else {
    console.log("frete = ", frete);
    console.log("Total = ", valorCompra + frete);
}

valorCompra = 100;

if (valorCompra >= 100) {
    console.log("Frete = R$0");
    console.log("Total = ", valorCompra);
} else {
    console.log("frete = ", frete);
    console.log("Total = ", valorCompra + frete);
}



//SÉTIMA QUESTÃO
console.log("\n\n");

let idade3 = 16;
let matricula2 = true;

if (idade3 >= 16 && matricula2 === true) {
    console.log("Inscrição permitida");
} else {
    console.log("Inscrição recusada");
}

idade3 = 16;
matricula2 = false;

if (idade3 >= 16 && matricula2 === true) {
    console.log("Inscrição permitida");
} else {
    console.log("Inscrição recusada");
}

idade3 = 15;
matricula2 = true;

if (idade3 >= 16 && matricula2 === true) {
    console.log("Inscrição permitida");
} else {
    console.log("Inscrição recusada");
}



//OITAVA QUESTÃO
console.log("\n\n");

let idade4 = 12;
if (idade4 <= 12 || idade4 >= 60){
    console.log("Ingresso com desconto");
} else {
    console.log("Ingresso com preço normal");
}

idade4 = 13;
if (idade4 <= 12 || idade4 >= 60){
    console.log("Ingresso com desconto");
} else {
    console.log("Ingresso com preço normal");
}

idade4 = 59;
if (idade4 <= 12 || idade4 >= 60){
    console.log("Ingresso com desconto");
} else {
    console.log("Ingresso com preço normal");
}

idade4 = 60;
if (idade4 <= 12 || idade4 >= 60){
    console.log("Ingresso com desconto");
} else {
    console.log("Ingresso com preço normal");
}



//NONA QUESTÃO
console.log("\n\n");

let nota2 = 4.9;
if (nota2 >= 5 && nota2 <= 9) {
    console.log("Nota dentro da faixa");
} else {
    console.log("Nota fora da faixa");
}

nota2 = 5;
if (nota2 >= 5 && nota2 <= 9) {
    console.log("Nota dentro da faixa");
} else {
    console.log("Nota fora da faixa");
}

nota2 = 9;
if (nota2 >= 5 && nota2 <= 9) {
    console.log("Nota dentro da faixa");
} else {
    console.log("Nota fora da faixa");
}

nota2 = 9.1;
if (nota2 >= 5 && nota2 <= 9) {
    console.log("Nota dentro da faixa");
} else {
    console.log("Nota fora da faixa");
}



//DÉCIMA QUESTÃO
console.log("\n\n");

let hora = 7;
if (hora >= 8 && hora < 17) {
    console.log("Biblioteca aberta");
} else {
    console.log("Biblioteca fechada");
}

hora = 8;
if (hora >= 8 && hora < 17) {
    console.log("Biblioteca aberta");
} else {
    console.log("Biblioteca fechada");
}

hora = 16;
if (hora >= 8 && hora < 17) {
    console.log("Biblioteca aberta");
} else {
    console.log("Biblioteca fechada");
}

hora = 17;
if (hora >= 8 && hora < 17) {
    console.log("Biblioteca aberta");
} else {
    console.log("Biblioteca fechada");
}
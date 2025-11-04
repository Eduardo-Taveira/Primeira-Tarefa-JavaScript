function calcular(){
let n1 = document.getElementById("num1").value;
let n2 = document.getElementById("num2").value;
Result = Number(n1) * Number(n2);
    document.getElementById("Resultado").innerText = Result;
}

function media(){
let n1 = document.getElementById("nota1").value;
let n2 = document.getElementById("nota2").value;
n1 = Number(n1)* 0.3;
n2 = Number(n2)* 0.7;
Result = Number(n1) + Number(n2);
    document.getElementById("media").innerText = Result;
}

function FolhaPagamento() {
    let valorHora = Number(document.getElementById("bruto1").value); // valor da hora
    let refeicoes = Number(document.getElementById("refeicao").value); // qtd de refeições
    let horas = Number(document.getElementById("horas").value); // horas trabalhadas

    let salarioBruto;

    // cálculo do salário bruto (até 40h normal, acima 40h triplo)
    if (horas <= 40) {
        salarioBruto = horas * valorHora;
    } else {
        let horasNormais = 40 * valorHora;
        let horasExtras = (horas - 40) * (valorHora * 3);
        salarioBruto = horasNormais + horasExtras;
    }

    // desconto das refeições (R$ 1,50 cada)
    let descontoRefeicao = refeicoes * 1.5;

    // salário líquido
    let salarioLiquido = salarioBruto - descontoRefeicao;

    // exibindo os resultados na tela
    document.getElementById("bruto").innerText = "R$ " + salarioBruto.toFixed(2);
    document.getElementById("desconto").innerText = "R$ " + descontoRefeicao.toFixed(2);
    document.getElementById("liquido").innerText = "R$ " + salarioLiquido.toFixed(2);
}

function informar(){
    /*3) Receba o valor do produto (input), sua quantidade (input), forma de pagamento (radio) – débito, pix, crédito.  Calcule e mostre (p) o total a pagar (quantidade multiplicada pelo valor).
Verifique a forma de pagamento escolhida. Se o valor a pagar for superior ou igual a R$ 1000,00 dê 10% de desconto. Se for escolhido pix será dado um desconto de 10% sobre o total calculado. Se for escolhido crédito não há desconto. Se for escolhido débito será dado um desconto de 5%.Exiba uma mensagem informando o total a pagar, o desconto e a forma e pagamento escolhida. */

    let valor = Number(document.getElementById("valorProduto").value);
    let quantidade = Number(document.getElementById("Quantidade").value);
    let formaPagamento = document.querySelector('input[name="forma"]:checked')?.value;
    let total = valor * quantidade;
    let desconto = 0;


            if (total >= 1000) {
        desconto = total * 0.10; 
    }
    if (formaPagamento === "Pix") {
    desconto += total * 0.10;
} else if (formaPagamento === "Débito") {
    desconto += total * 0.05;
} 
// Crédito não tem desconto extra

    let totalAPagar = total - desconto;

   document.getElementById("total").innerText = "R$" + totalAPagar.toFixed(2);
    document.getElementById("desconto").innerText = "R$" + desconto.toFixed(2);
    document.getElementById("tipoPagamento").innerText = formaPagamento;
            
}

function informarAno(){
    /* 4)Receba a ano de nascimento. Calcule e mostre quantos: anos, meses, dias, horas, minutos e semanas ele tem aproximadamente. Calcule também quantos anos ele terá em 2050. Os resultados devem ser mostrados no Console. */
    let anoNascimento = Number (document.getElementById("anoNascimento").value);
    let anoAtual = new Date().getFullYear();

   

    // idade em anos
    let idadeAnos = anoAtual - anoNascimento;

    // conversões aproximadas
    let idadeMeses = idadeAnos * 12;
    let idadeDias = idadeAnos * 365;
    let idadeHoras = idadeDias * 24;
    let idadeMinutos = idadeHoras * 60;
    let idadeSemanas = idadeDias / 7;

    // idade em 2050
    let idade2050 = 2050 - anoNascimento;

        alert(
                "Idade aproximada em anos: " + idadeAnos + "\n" +
                "Meses: " + idadeMeses + "\n" +
                "Dias: " + idadeDias + "\n" +
                "Horas: " + idadeHoras + "\n" +
                "Minutos: " + idadeMinutos + "\n" +
                "Semanas: " + idadeSemanas + "\n" +
                "Idade em 2050: " + idade2050
            );
    // exibindo no console
    console.log("Idade em anos: " + idadeAnos);
console.log("Idade em meses: " + idadeMeses);
console.log("Idade em dias: " + idadeDias);
console.log("Idade em horas: " + idadeHoras);
console.log("Idade em minutos: " + idadeMinutos);
console.log("Idade em semanas: " + idadeSemanas);
console.log("Idade em 2050: " + idade2050); 

}

function consMedio(){
    /* 5) Calcule o consumo médio de gasolina de um tanque de automóvel. Peça para o usuário entrar com a distância (km) e  o volume (litros). O consumo médio é calculado por meio da fórmula Cm = d (km) / v (litros). Mostre da forma que quiser. */
    let distancia = Number (document.getElementById("distancia").value);
    let volume = Number (document.getElementById("volume").value);

    let consumoMedio = distancia / volume;

     document.getElementById("consumo").innerText = consumoMedio;

}

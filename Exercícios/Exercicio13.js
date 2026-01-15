// Recebe dois números
// Recebe um sinal de operador
// Caso receba informações inválidas, avisar o usuário onde esta errado
// No final mostrar para o usuário o valor

function calculadora() {
    let num1 = Number(prompt("Digite o primeiro valor da operação:").replace(",", "."))
    if (isNaN(num1)) {
        alert("Informação de número inválida!")
        return calculadora()
    }
    else { }
    let operador = prompt("Informe o operador:")
    if (operador != '+') {
        if (operador != '-') {
            if (operador != '*') {
                if (operador != '/') {
                    alert("Informação de operador inválida!")
                    return calculadora()
                }
            }
        }
    }
    else { }
    let num2 = Number(prompt("Digite o segundo valor da operação:").replace(",", "."))
    if (isNaN(num2)) {
        alert("Informação de número inválida!")
        return calculadora()
    }
    else { }
    console.log(operacao(operador, num1, num2))
    return 'Obrigado por usar nossa calculadora'
}

function operacao(operador, numero1, numero2) {
    let resultado = ''
    switch (operador) {
        case '+':
            resultado = numero1 + numero2
            break;
        case '-':
            resultado = numero1 - numero2
            break;
        case '*':
            resultado = numero1 * numero2
            break;
        case '/':
            resultado = numero1 / numero2
            break;
    }
    return resultado
}

// Conversor de moeda
// Pergunte ao usuário o valor em reais e para qual moeda ele quer converter:
// 1 → Dólar (USD$ 1  =  R$ 5.3)
// 2 → Euro (EU$ 1 = R$ 6.2 )
// 3 → Peso Argentino (ARG$ 1 = R$ 0,0035)
// Calcular o valor convertido.
// Mostre o resultado no console.

function conversor() {
    let valorEmReais = Number(prompt("Insira o valor em reias que gostaria de converter: ").replace(",", "."))
    let moedaEscolhida = Number(prompt(`Digite o número da moeda de converção: 
        1 → Dólar (USD$ 1  =  R$ 5.3)
        2 → Euro (EU$ 1 = R$ 6.2 )
        3 → Peso Argentino (ARG$ 1 = R$ 0,0035)`))
    console.log(`O valor da conversão é =  ${operacaoConversao(valorEmReais, moedaEscolhida)}`)
    return "Obrigado por usar nosso conversor!"
}
function operacaoConversao(valor, moeda) {
    let resultado = ``
    switch (moeda) {
        case 1: resultado = `USD$ ${(valor / 5.3).toFixed(2)}`;
            break;
        case 2: resultado = `EU$ ${(valor / 6.2).toFixed(2)}`;
            break;
        case 3: resultado = `ARG$ ${(valor / 0.0035).toFixed(2)}`;
            break;
        default:
            alert("Opção inválida!")
            break;
    }
    return (resultado)

}

// Você foi contratado para desenvolver um sistema de descontos para um mercado. Sua tarefa é criar uma função 
// JavaScript que calcule o valor final de uma compra após a aplicação de descontos progressivos.
// Regras de negócio:
// Para compras acima de R$ 100,00, conceda 10% de desconto
// Para compras acima de R$ 200,00, conceda 15% de desconto
// Para compras acima de R$ 300,00, conceda 20% de desconto
// Para compras acima de R$ 500,00, conceda 25% de desconto
// Crie uma função que:
// Recebe o valor total da compra como parâmetro
// Retorna:
// Valor original da compra
// Valor do desconto aplicado
// Valor a ser pago após o desconto
// Percentual de desconto aplicado

function valorDeCompra() {
    let valor = Number(prompt("Insira o valor original da compra: ").replace(",",".").trim())
    if (isNaN(valor)) {
        alert("Informação inválida")
        return valorDeCompra()
    }
    else{}
    console.log(calculaDesconto(valor))
}
function calculaDesconto(valorSemDesconto){
    let compra = {}
    if (valorSemDesconto>=500) {
        compra.valorSemDescontoOBJ = valorSemDesconto
        compra.valorComDesconto = valorSemDesconto - (0.25*valorSemDesconto)
        compra.valorDoDesconto = valorSemDesconto - compra.valorComDesconto
        compra.porcentagemDoDesconto = '25%'
        return compra
    }
    else if (valorSemDesconto>=300){
        compra.valorSemDescontoOBJ = valorSemDesconto
        compra.valorComDesconto = valorSemDesconto - (0.2*valorSemDesconto)
        compra.valorDoDesconto = valorSemDesconto - compra.valorComDesconto
        compra.porcentagemDoDesconto = '20%'
        return compra
    }
    else if(valorSemDesconto>=200){
        compra.valorSemDescontoOBJ = valorSemDesconto
        compra.valorComDesconto = valorSemDesconto - (0.15*valorSemDesconto)
        compra.valorDoDesconto = valorSemDesconto - compra.valorComDesconto
        compra.porcentagemDoDesconto = '15%'
        return compra
    }
    else if(valorSemDesconto>=100){
        compra.valorSemDescontoOBJ = valorSemDesconto
        compra.valorComDesconto = valorSemDesconto - (0.1*valorSemDesconto)
        compra.valorDoDesconto = valorSemDesconto - compra.valorComDesconto
        compra.porcentagemDoDesconto = '10%'
        return compra
    }
    else{
        alert("O valor da compra é insuficiente para geral um desconto.")
        return
    }

}
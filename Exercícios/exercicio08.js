var quantoGastou = Number(prompt("Insira o valor aqui o total da compra (sem os centavos) para calcular seus pontos: "))

var pontos = quantoGastou * 2

alert("Você tem: "+pontos+" pontos")

var peso = Number(prompt("Digite o seu peso em Kg:"))
var altura = Number(prompt("Digite a sua altura em metros: (Ex: 1.85)"))

var IMC = peso/(altura*altura)

alert("O seu IMC é: "+IMC)
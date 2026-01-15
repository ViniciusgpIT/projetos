//Manipulação de dados
//Number

var numero = 20
console.log(numero.toString()) //20 em String
console.log(numero.toFixed(2)) //20.00 em String

//String 
var nome = "Vinicius Gomes"
console.log(nome.length) // Contagem de caracteres
console.log(nome.indexOf("Gomes")) // Posição do início da String chamada
console.log(nome.indexOf("Padilha")) // Retorna -1 ao não achar
console.log(nome.includes("Vini")) // Retorna valor boleano true, pois existe
console.log(nome.includes("Padi")) // Retorna valor boleano false, pois não exixte

//Transformações de String

console.log( nome.toUpperCase() ) // Torna todas as letras da String em Maiúsculas
console.log( nome.toLowerCase() ) // Torna todas as letras da String em minúsculas

var nomeComEspaco = " Vinicius Gomes   "
console.log( nomeComEspaco.trim()) // Retira os espaços vazios no começo e no final da String

var texto = "hello Word e hello pessoinhas"
console.log(texto.replace("hello","oi")) // Troca o primeiro item que achar
console.log(texto.replaceAll("hello","oi")) // Troca todos os items

//var totalDaCompra = (prompt("Digite o valor total da compra: ")).replace(",",".")
//totalDaCompra = Number(totalDaCompra)
//console.log(totalDaCompra)

//Condições
//if | else | else if
//Se a expressão dentro dos parenteses do IF for verdadeira(true), 
// acontece o que está dentro das chaves, se não acontece o que estiver nas chaves do else

if (1 == 2) {
    console.log("1 é igual a 1")
}
else{
    console.log("O número não é igual a 1")
}

// if (Condição) {
//    Código que irá executar caso a condição for verdadeira
//}else{
//    Código que irá executar caso a condição não for verdadeira
//}

// Operadores de comparação
// == compara igualdade
// < menor que
// > maior que
// <= menor ou igual
// >= maior ou igual
// != diferente de
// === estritamente igual (igual para caralh*)

//console.log("------------------")
//console.log(10==10) //true
//console.log("Erick"!='Erick') //false
//console.log("Victor" > 'Erick') //true
//console.log( "loasf aosfsak eafdaf" < "a") // false
//console.log(20=="20")//true
//console.log(20==="20")//false
//console.log(20>"abc")//false

//var numeroUsuario = Number(prompt("Digite um número para saber se ele é par ou impar"))

//if((numeroUsuario%2==0)){
//alert("Seu número é par!!")}
//else{
//    alert("Seu número é impar")}

var numeroUsuario = Number(prompt("Digite um número para saber se ele é: positivo, negativo ou zero"))

if(numeroUsuario>0){
    alert("O número digitado é positivo")
}
else if(numeroUsuario<0){
    alert("O número digitado é negativo")
}
else{
    alert("O número digitado é zero")
}
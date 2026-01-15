//Peça para o usuário informar um carro e guarde ele em um array global
//A cada informação que o usuário passar, mostre o array com o carro adicionado
//no console.log

// Melhore a sua função adicionando o abaixo:
// Quando o usuário digitar um carro, valide se o carro ja não exista no array.
// Caso não exista, inclua no array.
// Caso já exista, alerte o usuário

var arrayCarros = ["Corsa", "Onix", "Pikatwo", "Bulbasauro", "Squirtle", "Miaw", "Wizzy"]
function pedeCarro() {

    // let carro = prompt("Insira o modelo de carro:")
    // if (arrayCarros.indexOf(carro) != -1) {
    //     alert("Carro já inserido, tente outro modelo.")
    //     console.log(`O modelo já existe no índice ${arrayCarros.indexOf(carro)}`)
    //     return 'Tente novamente.'
    // }
    // arrayCarros.push(carro)
    // return arrayCarros
}
function listarCarros() {
    let contador = 0
    while (arrayCarros.length > contador) {
        console.log(`O carro ${arrayCarros[contador]} está listado na posição ${contador}`)
        contador++
    }
}

//-----------------------------------------------------------------------------------------------------------//

var arrNum = []

function pegaNumero() {

    while (arrNum.length < 10) {
        arrNum.push(Number(prompt("Insira um número qualquer:")))
    }
    return "Obrigado"
}

function somaNumeros() {
    let contador = 0
    let soma = 0
    while (arrNum.length > contador) {
        soma = soma + arrNum[contador]
        contador++
    }
    console.log(soma)

    return "Obrigado"
}

var listaDeCompras = []

function pegaItens() {

    alert("Insira itens na lista de compra, quando não tiver mais itens a inserir, digite FIM")

    while (listaDeCompras.includes('FIM') != true) {

        listaDeCompras.push(prompt("Insira o item que deseja adicionar a lista de compra").toUpperCase().trim())  

    listaDeCompras.pop();

    return listaDeCompras
}
}
//COndição CASO (switch case)

//Um programa que recebe um valor de 1 a 7 e mostra o dia da semana conforme o valor 
//digitado. 1 para domingo e 7 para sábado

function diasDaSemana() {
    let numero = Number(prompt("Digite um número de 1 à 7 para mostrar o dia da semana no console"))

    switch (numero) {
        case 1:
            console.log('Domingo')
            break;
        case 2:
            console.log('Segunda-feira')
            break;
        case 3:
            console.log('Terça-feira')
            break;
        case 4:
            console.log('Quarta-feira')
            break;
        case 5:
            console.log('Quinta-feira')
            break;
        case 6:
            console.log('Sexta-feira')
            break;
        case 7:
            console.log('Sábado-feira')
            break;
        default:
            break;
    }
}

function rhDaDiscordia() {
    let numOpcoes = Number(prompt("Digite um número de 1 a 5"))

    switch (numOpcoes) {
        case 1:
            console.log("Funcionário cadastrado com sucesso!")
            break;
        case 2:
            console.log("Consultando dados do funcionário...")
            break;
        case 3:
            console.log("Dados atualizado com sucesso!")
            break;
        case 4:
            console.log("Funcionário excluído.")
            break;
        case 5:
            console.log("Encerrando sistema...")
            break;

        default:
            console.log("Opção inválida, tente novamente")
            break;
    }
}

function xecaCodigo() {
    let codigo = prompt("Digite as três primeiras letras da categoria de produto que busca: \nExempo: ALI (para Alimentos) ; BEB (para Bebidas)").toUpperCase().trim()

    switch (codigo) {
        case "ALI":
            console.log("Categoria selecionada: Alimentos\nSetor: A")
            break;
        case "BEB":
            console.log("Categoria selecionada: Bebidas\nSetor: B")
            break;
        case "HIG":
            console.log("Categoria selecionada: Higiene\nSetor: C")
            break;
        case "LIM":
            console.log("Categoria selecionada: Limpeza\nSetor: D")
            break;
        case "UTI":
            console.log("Categoria selecionada: Utilidades domésticas\nSetor: E")
            break;

        default:
            console.log("Categoria não encontrada.")
            break;
    }


}

//OBJETO
// É composto por propriedades e valores

// var pessoa = {
//     nome: "Vinicius",
//     sobrenome = "Gomes",
//     idade: 26,
//     oculo = true
// }

// console.log(pessoa)

// console.log(pessoa.nome)
// console.log(pessoa.sobrenome)
// console.log(pessoa.idade)
// console.log(pessoa.oculo)

function meioDeTransporte() {
    let tipoDeTransporte = Number(prompt(`Qual o tipo de transporte que irá utilizar?\n
        Opções:\n
        1 -> Carro;\n
        2 -> Moto;\n
        3 -> Bicicleta;\n
        4 -> Transporte Público.`))
        console.log(verificaTransporte(tipoDeTransporte))
}

function verificaTransporte(opcaoDoUsuario) {
    let transporte = {}

    switch (opcaoDoUsuario) {
        case 1:
            transporte.tipo = "Carro",
                transporte.placa = prompt("Informe a placa do seu carro abaixo."),
                transporte.modelo = prompt("Informe o modelo do seu carro abaixo."),
                transporte.cor = prompt("Informe a cor do seu carro abaixo.")
            break;
        case 2:
            transporte.tipo = "Moto",
                transporte.placa = prompt("Informe a placa do seu moto abaixo."),
                transporte.modelo = prompt("Informe o modelo do seu moto abaixo.")
            break;
        case 3:
            transporte.tipo = "Bicicleta";
            alert("O número de vagas no bicicletário é limitada.")
            break;
        case 4:
            transporte.tipo = "Transporte público",
                transporte.valor = Number(prompt("Informe o valor diário das passagens"))
            break;
        default:
            alert("Opção inválida!\nInforme uma opção válida.")
            meioDeTransporte()
            break;
    }
    return transporte

}
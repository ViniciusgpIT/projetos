


//Função principal que Pede o tipo do transporte pro usuário
function meioDeTransporte() {
    let tipoDeTransporte = Number(prompt(`Qual o tipo de transporte que irá utilizar?\n
        Opções:\n
        1 -> Carro;\n
        2 -> Moto;\n
        3 -> Bicicleta;\n
        4 -> Transporte Público.`))

    //console.log que mostra o resultado da segunda função
    console.log(verificaTransporte(tipoDeTransporte))
}

//Segunda função, responsável por analisar a informação passada pelo usuário na função principal
function verificaTransporte(opcaoDoUsuario) {
    //Declaração de objeto sem atribuição de propriedade
    let transporte = {}
    //Switch que recebe a opção do usuário e decide qual case será efetuado
    switch (opcaoDoUsuario) {
        case 1:
            //transporte.tipo cria a propriedade tipo dentro do objeto transporte e atriu um valor a essa propriedade
            transporte.tipo = "Carro",
            //transporte.placa cria a propriedade placa dentro do objeto transporte e atriu um valor a essa propriedade
                transporte.placa = prompt("Informe a placa do seu carro abaixo."),
                transporte.modelo = prompt("Informe o modelo do seu carro abaixo."),
                transporte.cor = prompt("Informe a cor do seu carro abaixo.")
            break;
        case 2:
            transporte.tipo = "Moto",
                transporte.placa = prompt("Informe a placa do seu carro abaixo."),
                transporte.modelo = prompt("Informe o modelo do seu carro abaixo.")
            break;
        case 3:
            transporte.tipo = "Bicicleta";
            alert("O número de vagas no bicicletário é limitada.")
            break;
        case 4:
            transporte.tipo = "Transporte público",
                transporte.valor = Number(prompt("Informe o valor diário das passagens"))
            break;
            //caso nenhum dos cases seja validado, o switch vai pra opção default
        default:
            alert("Opção inválida!\nInforme uma opção válida.")
            //meioDeTransporte() executa a função principal novamente para que o usuário escolha uma opção que não caia no default
            meioDeTransporte()
            break;
    }
    //return transporte retorna o objeto transporte pra a função principal
    return transporte

}

//Criação de objetos, que seram preenchidos depois dependendo da necessidade

var transacao = {}
var feedBack = {}
var usuario1 = {
    saldo: 0
}
function infoTransacoes() {
    //Pergunta para o usuário se a transação é de depósito ou saque
    transacao.tipo = Number(prompt(`Informe o tipo de transação digitando: 
        1 -> Para entrada;
        2 -> Para saída.`))
    //Caso o usuário queira, ele pode descrever a transação neste prompt
    usuario1.descricao = prompt("Caso queira, descreva sua transação aqui:")
    //Pega o valor da transação
    transacao.valor = Number(prompt("Informe o valor da transação:").replace(",", ".")).toFixed(2)
    //Caso o valor seja negativo, aparecerá o alert informando
    if (transacao.valor < 0) {
        alert("Números negativos não são válidos")
    }
//switch case para caso a transação seja entrada ou saída(Depósito ou saque)
    switch (transacao.tipo) {
        case 1:
            //Caso seja depósito, o programa não solicitara a categoria da transação
            transacao.tipo = "Entrada"
            usuario1.saldo = Number(usuario1.saldo) + Number(transacao.valor)
            feedBack.saldoAtual = usuario1.saldo
            feedBack.registro = "Transação registrada com sucesso!"
            usuario1.registro = "Transação registrada com sucesso!"
            console.log(usuario1)
            usuario1.descricao = ''
            return
        case 2:
            //Caso seja saque, seré direcionado para outra função que valida e informa para o usuário se
            //o gasto é excessivo ou não em alguma categoria
            transacao.tipo = "Saída"
            usuario1.saldo = usuario1.saldo - transacao.valor
            feedBack.saldoAtual = usuario1.saldo
            feedBack.registro = "Transação registrada com sucesso!"
            usuario1.registro = "Transação registrada com sucesso!"
            break;
        default:
            alert("Opção inválida, tente novamente.")
            return infoTransacoes()
    }
    transacao.categoria = Number(prompt(`Informe a categoria de sua transação:
            1 -> Alimentação
            2 -> Moradia
            3 -> Transporte
            4 -> Salário
            5 -> Cigarro`))
    switch (transacao.categoria) {
        case 1:
            transacao.categoria = "Alimentação"
            if (transacao.valor > 2000)
                alert("Gasto excessivo com Alimentação")
            break;
        case 2:
            transacao.categoria = "Moradia"
            if (transacao.valor > 5000)
                alert("Gasto excessivo com Moradia")
            break;
        case 3:
            transacao.categoria = "Transporte"
            if (transacao.valor > 500)
                alert("Gasto excessivo com Transporte")
            break;
        case 4:
            transacao.categoria = "Salário"
            if (transacao.valor > 7000)
                alert("Gasto excessivo com Salário")
            break;
        case 5:
            transacao.categoria = "Cigarro"
            if (transacao.valor > 300)
                alert("Gasto excessivo com Cigarro")
            break;

        default:
            break;
    }
    console.log(feedBack)
}
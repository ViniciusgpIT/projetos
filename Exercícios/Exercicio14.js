function criaPerfil() {
    let dadosPessoais = {}
    dadosPessoais.nome = prompt("Digite seu nome:")
    dadosPessoais.idade = Number(prompt("Digite sua idade:"))
    dadosPessoais.localização = {}
    dadosPessoais.localização.cidade = prompt("Digite o nome da sua cidade: ")

    console.log(dadosPessoais)
    return "Obrigado!"
}

function mostraProduto() {
    let info = {
        financeiro: {},

    }
    info.nome = prompt("Informe o nome do produto:")
    info.categoria = prompt("Informe a categoria do produto:")
    info.financeiro.preco = Number(prompt("Informe o preço do produto:").replace(",", ".")).toFixed(2)
    info.financeiro.desconto = (0.1 * info.financeiro.preco).toFixed(2)

    console.log(info)
    return "Obrigado!"
}

function backLog() {
    let detalhes = {
        status: {
            concluida: false
        }
    }
    detalhes.titulo = prompt("Escreva o título do projeto:")
    detalhes.descricao = prompt("Descreva o objetivo do projeto:")
    detalhes.status.prioridade = Number(prompt(`Escolha o nível de prioridade digitando o número correspondente:
        1 -> Prioridade Alta;
        2 -> Prioridade Média;
        3 -> Prioridade Baixa.`))
    switch (detalhes.status.prioridade) {
        case 1:
            detalhes.status.prioridade = "Prioridade Alta"
            break;
        case 2:
            detalhes.status.prioridade = "Prioridade Média"
            break;
        case 3:
            detalhes.status.prioridade = "Prioridade Baixa"
            break;

        default:
            alert("Opção inválida! Recomece o processo")
            return backLog()
    }
    console.log(detalhes)
    return "Obrigado!"
}

var transacao = {}
var feedBack = {}
var usuario1 = {
    saldo: 0
}
function infoTransacoes() {
    transacao.tipo = Number(prompt(`Informe o tipo de transação digitando: 
        1 -> Para entrada;
        2 -> Para saída.`))
    usuario1.descricao = prompt("Caso queira, descreva sua transação aqui:")
    transacao.valor = Number(prompt("Informe o valor da transação:").replace(",", ".")).toFixed(2)
    if (transacao.valor < 0) {
        alert("Números negativos não são válidos")
    }

    switch (transacao.tipo) {
        case 1:
            transacao.tipo = "Entrada"
            usuario1.saldo = Number(usuario1.saldo) + Number(transacao.valor)
            feedBack.saldoAtual = usuario1.saldo
            feedBack.registro = "Transação registrada com sucesso!"
            usuario1.registro = "Transação registrada com sucesso!"
            console.log(usuario1)
            usuario1.descricao = ''
            return
        case 2:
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
class Projeto {
    constructor(obj) {
        this.nome = obj.nome
        this.cliente = obj.cliente
        this.orcamento = Number(obj.orcamento)
        this.valorGasto = Number(obj.valorGasto)
        this.responsavel = obj.responsavel
        this.status = 'Em Andamento'
        this.saldo = 0
    }
    retornaSaldo() {
        this.saldo = Number(this.orcamento - this.valorGasto)
        return
    }
    somarValorAoOrcamento() {
        if (this.status == "Encerrado") {
            alert("Não é possível adicionar gastos a um projeto encerrado.")
        } else {
            let valorASerGasto = Number(prompt("Informe o valor a ser gasto:"))
            this.valorGasto += valorASerGasto
            this.saldo = this.orcamento - this.valorGasto
        }
    }
    mudarResponsavel() {
        this.responsavel = prompt(`Informe o nome do novo responsável pelo ${this.nome}`)
    }
    alteraStatus() {
        if (this.status == 'Em Andamento' && this.saldo >= 0) {
            this.status = "Encerrado"
        }
    }
    reabreProjeto() {
        if (this.status == "Encerrado" && this.saldo > 0) {
            this.status = 'Em Andamento'
        }
    }
}

var arrProjetos = []

function criarProjeto() {
    let novoProjeto = {
        nome: (document.getElementById("nomeProjeto").value).trim(),
        cliente: (document.getElementById("nomeCliente").value).trim(),
        orcamento: Number(document.getElementById("orcamentoIni").value),
        valorGasto: Number(document.getElementById("valorGastp").value),
        responsavel: (document.getElementById("nomeResponsavel").value).trim(),
        status: 'Em Andamento',
        saldo: 0
    }

    if (novoProjeto.nome == '' || (novoProjeto.nome).length < 3) {
        alert('Infelizmente, não seguiremos com o cadastro devido erro no preenchimento do campo "Nome do Projeto".')
        return
    }
    if (novoProjeto.cliente == '' || (novoProjeto.cliente).length < 3) {
        alert('Infelizmente, não seguiremos com o cadastro devido erro no preenchimento do campo "Nome do Cliente".')
        return
    }
    if (novoProjeto.responsavel.split(' ').length < 2) {
        alert('Infelizmente, não seguiremos com o cadastro devido erro no preenchimento do campo "Nome do Responsável".')
        return
    }
    if (novoProjeto.valorGasto <= 0 || novoProjeto.valorGasto > novoProjeto.orcamento) {
        alert('Infelizmente, não seguiremos com o cadastro devido erro no preenchimento do campo "Valor inicial Gasto", ou o Valor Gasto excede o valor do Orçamento.')
        return
    }
    if (novoProjeto.orcamento <= 0) {
        alert('Infelizmente, não seguiremos com o cadastro devido erro no preenchimento do campo "Valor inicial do Orçamento".')
        return
    }
    let projProj = new Projeto(novoProjeto)
    arrProjetos.push(projProj)
    imprimeTabela()
}
var valoresGastos = 0
var orcamentosCadastrados = 0
var saldoGeral = 0

function imprimeTabela() {
    document.getElementById("corpoDaTabela").innerHTML = ''
    document.getElementById("resumo").innerHTML = ''
    for (const i in arrProjetos) {

        arrProjetos[i].retornaSaldo()
        if (arrProjetos[i].saldo >= 0) {
            let linhaDaTabela = `<tr>
        <td>${arrProjetos[i].nome}</td>
        <td>${arrProjetos[i].cliente}</td>
        <td>${arrProjetos[i].responsavel}</td>
        <td>${arrProjetos[i].orcamento}</td>
        <td>${arrProjetos[i].valorGasto}</td>
        <td>${arrProjetos[i].saldo}</td>
        <td>${arrProjetos[i].status}</td>
        <td style="text-align: center;" class="btn-group" role="group" aria-label="Basic example">
        <button type="button" class="btn btn-secondary" onclick="arrProjetos[${i}].somarValorAoOrcamento();imprimeTabela()">Novo Gasto</button>
        <button type="button" class="btn btn-secondary" onclick="arrProjetos[${i}].mudarResponsavel();imprimeTabela()">Novo Responsável</button>
        <button type="button" class="btn btn-secondary" onclick="arrProjetos[${i}].alteraStatus();imprimeTabela()">Novo Status</button>
        <button type="button" class="btn btn-secondary" onclick="arrProjetos[${i}].reabreProjeto();imprimeTabela()">Reabrir Projeto</button>
        </td>
        </tr>
        `
            document.getElementById("corpoDaTabela").innerHTML += linhaDaTabela
        }
        if (arrProjetos[i].saldo < 0) {
            let linhaDaTabela = `<tr>
        <td>${arrProjetos[i].nome}</td>
        <td>${arrProjetos[i].cliente}</td>
        <td>${arrProjetos[i].responsavel}</td>
        <td>${arrProjetos[i].orcamento}</td>
        <td>${arrProjetos[i].valorGasto}</td>
        <td class="bg-danger text-white">${arrProjetos[i].saldo}</td>
        <td>${arrProjetos[i].status}</td>
        <td style="text-align: center;" class="btn-group" role="group" aria-label="Basic example">
        <button type="button" class="btn btn-secondary" onclick="arrProjetos[${i}].somarValorAoOrcamento();imprimeTabela()">Novo Gasto</button>
        <button type="button" class="btn btn-secondary" onclick="arrProjetos[${i}].mudarResponsavel();imprimeTabela()">Novo Responsável</button>
        <button type="button" class="btn btn-secondary" onclick="arrProjetos[${i}].alteraStatus();imprimeTabela()">Novo Status</button>
        <button type="button" class="btn btn-secondary" onclick="arrProjetos[${i}].reabreProjeto();imprimeTabela()">Reabrir Projeto</button>
        </td>
        </tr>
        `
            document.getElementById("corpoDaTabela").innerHTML += linhaDaTabela
        }
    }
    for (const i in arrProjetos) {
        valoresGastos += arrProjetos[i].valorGasto
        orcamentosCadastrados += arrProjetos[i].orcamento
        saldoGeral += arrProjetos[i].saldo
    }
    document.getElementById("resumo").innerHTML = ` Valor total de orçamentos = R$${orcamentosCadastrados}  |  Valor total Gasto = R$${valoresGastos}  |  O saldo geral = R$${saldoGeral}`

    valoresGastos = 0
    orcamentosCadastrados = 0
    saldoGeral = 0
}
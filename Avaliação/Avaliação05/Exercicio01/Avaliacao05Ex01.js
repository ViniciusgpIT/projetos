class Chamado {
    constructor(obj) {
        this.titulo = obj.titulo
        this.descricao = obj.descricao
        this.responsavel = obj.responsavel
        this.etapa = 'Aberto'
    }
    avancarEtapa() {
        if (this.etapa == 'Aberto') {
            this.etapa = 'Em Análise'
            return
        }
        if (this.etapa == 'Em Análise') {
            this.etapa = 'Encerrado'
            return
        }
    }
    voltarEtapa() {
        if (this.etapa == 'Em Análise') {
            this.etapa = 'Aberto'
            return
        }
    }
    alteraDescriacao() {
        this.descricao = prompt("Insira a nova descrição do chamado:")
    }
    alteraResponsavel() {
        this.responsavel = prompt("Insira o novo Responsável pelo chamado:")
    }
}

var arrChamados = []

function criaChamado() {
    let novoChamado = {
        titulo: (document.getElementById('tituloChamado').value).trim(),
        descricao: (document.getElementById('descricaoChamado').value).trim(),
        responsavel: (document.getElementById('responsavelChamado').value).trim(),
        etapa: 'Aberto'
    }
    if (novoChamado.titulo == '' || (novoChamado.titulo).length < 3) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Título não preenchido!",
        });
        return
    } if (novoChamado.descricao == '') {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Descrição não preenchido!",
        });
        return
    } if (novoChamado.responsavel == '') {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Responsável não preenchido!",
        });
        return
    }
    let newChamado = new Chamado(novoChamado)
    arrChamados.push(newChamado)
}

function imprimirTabela() {
    document.getElementById('corpoDaTabela').innerHTML = ''

    let contAberto = 0
    let contAnalise = 0
    let contEncerrado = 0

    for (const i in arrChamados) {
        let linhaDaTabela = `<tr>
        <td>${arrChamados[i].titulo}</td>
        <td>${arrChamados[i].descricao}</td>
        <td>${arrChamados[i].responsavel}</td>
        <td>${arrChamados[i].etapa}</td>
        <td style="text-align: center;" class="btn-group" role="group" aria-label="Basic example">
        <button type="button" class="btn btn-secondary" onclick="arrChamados[${i}].avancarEtapa();imprimirTabela()">Avançar Etapa</button>
        <button type="button" class="btn btn-secondary" onclick="arrChamados[${i}].voltarEtapa();imprimirTabela()">Voltar Etapa</button>
        <button type="button" class="btn btn-secondary" onclick="arrChamados[${i}].alteraDescriacao();imprimirTabela()">Alterar Descrição</button>
        <button type="button" class="btn btn-secondary" onclick="arrChamados[${i}].alteraResponsavel();imprimirTabela()">Alterar Responsável</button>
        </td>
        </tr>`

        if (arrChamados[i].etapa == 'Aberto') {
            contAberto++
        }
        if (arrChamados[i].etapa == 'Em Análise') {
            contAnalise++
        }
        if (arrChamados[i].etapa == 'Encerrado') {
            contEncerrado++
        }
        document.getElementById('corpoDaTabela').innerHTML += linhaDaTabela
        document.getElementById('contagem').innerHTML = `A=${contAberto}||EA=${contAnalise}||EN=${contEncerrado}`
    }
}
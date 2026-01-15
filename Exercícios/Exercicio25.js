// Crie uma aplicação para gerenciar tarefas diárias usando classes em JavaScript.
// Cada tarefa deve ter título, descrição e um status de concluída ou pendente.
// A classe deve ter 3 métodos que permitam:
// marcar a tarefa como concluída,
// alterar a descrição,
// reiniciar a tarefa (voltando para pendente e limpando a descrição).
// Ao adicionar uma tarefa, ela deve aparecer em uma tabela com botões para acionar cada método.
// A tabela deve atualizar os dados da tarefa conforme os métodos forem usados.
// Abaixo da tabela deve mostrar quantas tarefas tem no total, quantas estão pendentes e quantas estão concluídas

class Tarefas {
    constructor(obj) {
        this.titulo = obj.titulo
        this.descricao = obj.descricao
        this.status = obj.status
    }

    marcarConcluida() {
        this.status = "Concluída"
    }
    mudarDescricao() {
        this.descricao = prompt("Adicione a nova descrição:")
    }
    restart() {
        this.status = "Pendente"
        this.descricao = ""
    }

}
var arrTarefas = []

function adicionarTarefa() {
    let novaTarefa = {
        titulo: document.getElementById('tarefaTitulo').value,
        descricao: document.getElementById('tarefaDescricao').value,
        status: document.getElementById('tarefaStatus').value,
    }
    switch (novaTarefa.status) {
        case '1':
            novaTarefa.status = 'Pendente'
            break;
        case '2':
            novaTarefa.status = 'Concluída'
            break;
    }

    let tarefa = new Tarefas(novaTarefa)
    arrTarefas.push(tarefa)
    listarTarefas()
}

function listarTarefas() {
    let contadorPendente = 0
    let contadorConcluido = 0
    let contadorTarefa = 0
    document.getElementById('corpoDaTabela').innerHTML = ''
    for (const tarefaIndex in arrTarefas) {
        let tabelaHTML = `<tr>
            <td style="border: 1px solid black;">${arrTarefas[tarefaIndex].titulo}</td>
            <td style="border: 1px solid black;">${arrTarefas[tarefaIndex].descricao}</td>
            <td style="border: 1px solid black;">${arrTarefas[tarefaIndex].status}</td>
            <td>
            <button type="button" onclick="arrTarefas[${tarefaIndex}].marcarConcluida();listarTarefas()">
            Concluída
            </button>
            </td>        
            <td><button type="button" onclick="arrTarefas[${tarefaIndex}].mudarDescricao();listarTarefas()">Alterar Descrição</button></td>
            <td><button type="button" onclick="arrTarefas[${tarefaIndex}].restart();listarTarefas()">Reiniciar Status</button></td>        
        </tr>`
        document.getElementById('corpoDaTabela').innerHTML += tabelaHTML

        if (arrTarefas[tarefaIndex].status == 'Pendente') {
            contadorPendente ++
        }
        if (arrTarefas[tarefaIndex].status == 'Concluída') {
            contadorConcluido ++
        }
        contadorTarefa++
    }
    document.getElementById('infoTabela').innerHTML = `Temos ${contadorTarefa} tarefas,${contadorPendente} tarefas pendentes e ${contadorConcluido} tarefas concluídas.`
}

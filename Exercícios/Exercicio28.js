// Crie uma página em HTML e JavaScript que busque dados de pessoas de um JSON Server e exiba em uma tabela
// Exiba na tabela o ID, Nome e Email.
// Cada linha deve ter um botão “Detalhes” que mostra todas as informações da pessoa clicada abaixo da tabela.

function puxaTabela() {
    document.getElementById("corpoDaTabela").innerHTML = ''


    let url = `http://localhost:3000/pessoas/`

    fetch(url).then(resp => resp.json()).then(data => {
        for (const i of data) {
            let linhaTabela = `
            <tr>
                <td>${i.id}</td>
                <td>${i.nome}</td>
                <td>${i.email}</td>
                <td>
                <button type="button" class="btn btn-info" onclick="puxaDetalhes('${i.id}')">Detalhes</button>
                </td>
            </tr>
            `
            document.getElementById("corpoDaTabela").innerHTML += linhaTabela
        }
    })
}
puxaTabela()

function puxaDetalhes(id) {
    document.getElementById("campoDetalhes").innerHTML = ''

    let url = `http://localhost:3000/pessoas/${id}`

    fetch(url).then(resp => resp.json()).then(data => {
        document.getElementById("campoDetalhes").innerHTML = `Detalhes de ${data.nome}: Telefone: ${data.telefone} || E-mail: ${data.email} || Idade: ${data.idade} || Cidade: ${data.cidade} || Estado: ${data.estado}.`

    })
}
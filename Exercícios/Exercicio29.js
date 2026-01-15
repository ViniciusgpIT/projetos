// Crie uma página em HTML e JavaScript que busque informações de um JSON Server e exiba em duas tabelas relacionadas.
// Na primeira tabela, mostre a lista de departamentos.
// Cada linha deve ter um botão “Ver Funcionários”.
// Ao clicar em um departamento, deve aparecer abaixo uma segunda tabela mostrando somente
// os funcionários daquele departamento, também buscados do JSON Server.

function tabelaDep() {
    document.getElementById('corpoDaTabela').innerHTML = ""

    let url = 'http://localhost:3000/departamentos'

    fetch(url).then(resp => resp.json()).then((data) => {
        for (let i of data) {
            let linhaTabela = `
            <tr>
                <td>${i.id}</td>
                <td>${i.nome}</td>
                <td>${i.local}</td>
                <td> <button type="button" class="btn btn-info" onclick="tabela2(${i.id},'${i.nome}')">Ver Funcionários</button></td>
            </tr>
            `
            document.getElementById('corpoDaTabela').innerHTML += linhaTabela
        }
    })
}
tabelaDep()

function tabela2(id,departamento) {

    document.getElementById('tabela2').innerHTML = `
    
            <table style="padding: 0 5% 10% 5%" class="table table-dark">
                <thead>
                <tr>
                <th><h1>Funcionarios</h1></th>
                </tr>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Cargo</th>
                        <th>Salário</th>
                        <th>Departamento</th>
                    </tr>
                </thead>
                <tbody id="corpoDaTabela2">
                </tbody>
            </table>
    `
    let url = `http://localhost:3000/funcionarios?departamentoId=${id}`

    fetch(url).then(resp => resp.json()).then(data => {
        for (const i of data) {
            let linhaTabela2 = `
            <tr>
            <td>${i.id}</td>
            <td>${i.nome}</td>
            <td>${i.cargo}</td>
            <td>R$${i.salario.toFixed(2)}</td>
            <td>${departamento}</td>
            </tr>
            `
            document.getElementById('corpoDaTabela2').innerHTML += linhaTabela2
        }
    })
}
// Exercício 03
// Crie uma aplicação que consuma três endpoints do JSON-Server:
// vagas – informações das vagas
// empresas – lista de empresas
// candidatos – lista de candidatos com os ids das vagas em que estão inscritos
// Na tela, mostre uma tabela de vagas com as colunas:
// Cargo, Empresa, Salário, Tipo de contratação
// Inclua um filtro por empresa para exibir apenas as vagas daquela empresa.
// Caso não encontre nenhuma empresa pelo filtro, mostre uma mensagem para o usuário informando “Nenhuma vaga encontrada”
// Caso o campo esteja vazio, mostre vagas de todas as empresas
// Inclua um filtro por Tipo de contratação para exibir vagas apenas daquele tipo
// Caso não encontre nenhuma empresa pelo filtro, mostre uma mensagem para o usuário informando “Nenhuma vaga encontrada”
// Caso o campo esteja vazio, mostre vagas de todos os tipos de contratação
// Caso os dois filtros estejam preenchidos, considere os dois para fazer a filtragem 
// utilize o & para mandar mais de um filtro na URL da requisição
// Mostre a média salarial das vagas que estão sendo mostradas
// Ao clicar no botão de uma vaga, mostre abaixo da tabela de vagas, uma tabela com os candidatos inscritos na vaga clicada (nome e e-mail).
// Caso não encontre nenhum candidato para a vaga, mostre uma mensagem para o usuário informando “Nenhum candidato cadastrado para esta vaga”

function imprimirVagas() {
    document.getElementById("tabelaVagas").innerHTML = ''
    document.getElementById('infoSalarios').innerText = ''

    let empUsu = document.getElementById("campoEmpresa").value.trim()
    let tipoUsu = document.getElementById("tipoDeContratacao").value.trim()
    switch (tipoUsu) {
        case '1':
            tipoUsu = ''
            break;
        case '2':
            tipoUsu = 'CLT'
            break;
        case '3':
            tipoUsu = 'PJ'
            break;
    }
    let url = `http://localhost:3000/empresas?nome=${empUsu}`
    fetch(url).then(resp => resp.json()).then(arrEmpresas => {
        let idEmpresa = ''
        let nomeEmpresa = ''
        if (arrEmpresas.length == 0) {
            alert("Nenhuma Vaga Encontrada")
            return
        }
        if (arrEmpresas.length == 1) {
            idEmpresa = arrEmpresas[0].id
            nomeEmpresa = arrEmpresas[0].nome
        }
        let url2 = `http://localhost:3000/vagas?tipo=${tipoUsu}&empresaId=${idEmpresa}`
        fetch(url2).then(resp2 => resp2.json()).then(arrVagas => {

            if (arrVagas.length == '') {
                alert("Nenhuma vaga encontrada")
                return
            }
            let somaSalarios = 0
            for (const i of arrVagas) {
                let linhaTabela1 = `
                <tr>
                    <th>${i.titulo}</th>
                    <th>${(arrEmpresas.length == 1) ? nomeEmpresa : arrEmpresas[i.empresaId - 1].nome}</th>
                    <th>${i.salario.toFixed(2)}</th>
                    <th>${i.tipo}</th>
                    <th><button type="button" class="btn btn-info" onclick="imprimirCandidatos(${i.id})">Filtrar Vagas</button></th>
                </tr>
            `
                document.getElementById("tabelaVagas").innerHTML += linhaTabela1
                somaSalarios += Number(i.salario)
            }
            let mediaSalarial = somaSalarios / Number(arrVagas.length)
            document.getElementById('infoSalarios').innerText = `A média salarial das vagas mostradas é de R$${mediaSalarial.toFixed(2)}.`
        })
    })
}
imprimirVagas()
function imprimirCandidatos(vagaId) {
    document.getElementById("tabelaCandidatos").innerHTML = ''
    let url = `http://localhost:3000/candidatos?vagaId=${vagaId}`
    fetch(url).then(resp => resp.json()).then(data => {
        if (data.length == '') {
            alert("Nenhum candidato cadastrado para esta vaga")
            return
        }
        for (let i of data) {
            let linhaTabela2 = `
            <tr>
            <td>${i.nome}</td>
            <td>${i.idade}</td>
            <td>${i.experiencia}</td>
            </tr>
            `
            document.getElementById("tabelaCandidatos").innerHTML += linhaTabela2
        }
    })
}
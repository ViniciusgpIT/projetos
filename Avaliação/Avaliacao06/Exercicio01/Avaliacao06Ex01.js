// Na tela, monte uma tabela listando todos os vendedores.
// Em cada linha, deve haver um botão “Mostrar vendas”.
// Acima da tabela, adicione um campo de filtro por unidade.
// Ao digitar o nome da unidade (por exemplo, “São Paulo”), a tabela deve mostrar apenas os vendedores dessa unidade.
// Se a unidade informada não existir, exiba uma mensagem de erro ou alerta, sem quebrar o código.
// Caso o campo esteja vazio, mostre todos os vendedores

// Quando o botão “Mostrar vendas” for clicado, o sistema deve:
// Buscar as vendas desse vendedor
// Calcular o total vendido e o valor total da comissão (baseado no percentual do vendedor).
// comissão = (percentual de comissão/100) ∗ total vendido
// Mostre uma tabela com todas as vendas do vendedor
// Mostre a data formata em dd/mm/yyyy
// Mostrar os resultados abaixo da tabela, com o nome do vendedor, total de vendas e comissão total.

function carregarTabela1() {
    document.getElementById("corpoDaTabela1").innerHTML = ''
    document.getElementById("corpoDaTabela2").innerHTML = ''
    document.getElementById("resultadoDeVendas").innerHTML = ''
    let uniSelc = document.getElementById("campoUnidade").value.trim()

    let url = `http://localhost:3000/vendedores?unidade=${uniSelc}`
    fetch(url).then(resp => resp.json()).then(data => {

        if (data.length == 0) {
            alert("Unidade solicitada não encontrada, tente novamente")
            document.getElementById("campoUnidade").value = ''
            carregarTabela1()
            return
        }

        for (const i of data) {
            let linhaTabela1 = `
                    <tr>
                        <td>${i.id}</td>
                        <td>${i.nome}</td>
                        <td>${i.unidade}</td>
                        <td>${i.percentualComissao}%</td>
                        <td>
                            <button type="button" class="btn btn-info"
                            onclick="carregarTabela2(${i.id},${i.percentualComissao},'${i.nome}')">Mostrar vendas</button>
                        </td>
                    </tr>
                `
            document.getElementById("corpoDaTabela1").innerHTML += linhaTabela1
        }
    })
}
carregarTabela1()

function carregarTabela2(id, percntComis, nome) {
    document.getElementById("corpoDaTabela2").innerHTML = ''

    let url2 = `http://localhost:3000/vendas?vendedorId=${id}`
    fetch(url2).then(resp2 => resp2.json()).then(data2 => {
        let totalVendido = 0
        for (const i of data2) {
            let dataDate = new Date(i.data)
            let linhaTabela2 = `
                    <tr>
                        <td>${i.id}</td>
                        <td>R$${i.valorVenda}</td>
                        <td>${dataDate.toLocaleDateString('pt-BR')}</td>
                    </tr>
                `
            totalVendido += i.valorVenda
            let comissao = (percntComis / 100) * totalVendido
            document.getElementById("corpoDaTabela2").innerHTML += linhaTabela2
            document.getElementById("resultadoDeVendas").innerHTML = `Vendedor: ${nome} | Total Vendido: R$${totalVendido.toFixed(2)} | Comissão: R$${comissao.toFixed(2)}`
        }
    })
}
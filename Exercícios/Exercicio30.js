// Crie uma página em HTML e JavaScript que consuma dados de três endpoints diferentes do JSON Server
// Cada pedido está associado a um cliente e contém itens (produtos) relacionados
// A página deve exibir:
// Uma tabela listando todos os pedidos, mostrando o ID do pedido, nome do cliente, data (formato dd/mm/yyyy) e status.
// Um botão “Ver Detalhes” em cada linha da tabela de pedidos que, ao clicar, mostre em outra área:
// A tabela de produtos pertencentes ao pedido.
// O total do pedido

function tabelaDePedidos() {
    document.getElementById('corpoTabelaPedidos').innerHTML = ""

    let urlCliente = `http://localhost:3000/clientes/`
    fetch(urlCliente).then(respCliente => respCliente.json()).then((cliente) => {
        let url = `http://localhost:3000/pedidos`

        fetch(url).then(resp => resp.json()).then((data) => {
            for (let i of data) {
                let dataMudada = new Date(i.data)
                let dataBR = dataMudada.toLocaleDateString('pt-BR')
                let linhaTabela = `
                <tr>
                <td>${i.id}</td>
                <td>${cliente[i.clienteId - 1].nome}</td>
                <td>${dataBR}</td>
                <td>${i.status}</td>
                <td> <button type="button" class="btn btn-info" onclick="tabelaDetalhes(${i.id}),document.getElementById('tabela2').style.visibility = 'visible'">Ver Detalhes</button></td>
                </tr>
                `
                document.getElementById('corpoTabelaPedidos').innerHTML += linhaTabela
            }
        })
    })
}
tabelaDePedidos()

function tabelaDetalhes(id) {
    document.getElementById('corpoDaTabela2').innerHTML = ''
    document.getElementById('peDaTabela').innerHTML = ''
    let url = `http://localhost:3000/produtos?pedidoId=${id}`

    let precoPedido = 0
    fetch(url).then(resp => resp.json()).then(data => {
        for (const i of data) {
            let linhaTabela2 = `
            <tr>
            <td>${i.id}</td>
            <td>${i.pedidoId}</td>
            <td>${i.nome}</td>
            <td>${i.quantidade}</td>
            <td>R$${i.preco}</td>
            </tr>
            `
            precoPedido += i.preco * i.quantidade
            document.getElementById('corpoDaTabela2').innerHTML += linhaTabela2
        }
        document.getElementById('peDaTabela').innerHTML = `<tr>
        <td colspan="5" style="text-align: center;">O preço total do pedido é de R$${precoPedido.toFixed(2)}</td>
        </tr>
        `
    })
}
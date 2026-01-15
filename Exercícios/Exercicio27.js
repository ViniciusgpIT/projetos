// Crie uma página em HTML e JavaScript que busque dados de produtos de um JSON Server e mostre as informações na tela
// Ao carregar a página, faça uma requisição GET para o servidor e exiba todos os produtos em uma tabela
// EXTRA: Colocar acima da tabela um campo para filtrar os produtos pela categoria digitada
// Caso nenhum produto for encontrado,  mostre uma mensagem avisando isso
// EXTRA 2: Coloque o valor total em estoque na tabela (preço x quantidade de estoque)
// Mostre também a média do preço unitário e o total em estoque de todos os produtos

var filtragem = ``
function carregaTabela() {
    document.getElementById("peDaTabela").innerHTML = ''
    document.getElementById("corpoDaTabela").innerHTML = ''
    let url = `http://localhost:3000/produtos${filtragem}`
    fetch(url)
        .then((resp) => resp.json())
        .then((data) => {
            let precoEstoque = 0
            let somaPreco = 0
            for (let i of data) {
                let linhaTabela = `
                <tr>
                    <td>${i.id}</td>
                    <td>${i.nome}</td>
                    <td>R$ ${i.preco}</td>
                    <td>${i.categoria}</td>
                    <td>${i.estoque}</td>
                </tr>`
                document.getElementById("corpoDaTabela").innerHTML += linhaTabela
                somaPreco += Number(i.preco)
                precoEstoque += Number(i.preco * i.estoque)
            }
                
            let mediaPreco = somaPreco / data.length
            document.getElementById("peDaTabela").innerHTML = `<td colspan="6">A média dos preços é igual a R$${mediaPreco.toFixed(2)}, o valor do estoque é R$${precoEstoque.toFixed(2)}, com média de valor de R$${mediaEstoque.toFixed(2)}.</td>`
        })
}
carregaTabela()
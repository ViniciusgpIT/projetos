// Faça um sistema de cadastro de itens de uma loja que ao clicar no botão "Adicionar",
// vai inserir todas as informações digitadas nos inputs dentro do array de lista de produtos.
// Cada produto é um objeto com as propriedades:
// - Nome
// - Preço
// - Categoria
// - Estoque
// Valide para nenhuma das informações serem vazias.
// Valide para Preço e Estoque serem números
// Ao final de cada inclusão de item, mostre no console todos itens no formato:
// "O item [NOME DO ITEM] é da categoria [NOME CATEGORIA] e custa [PREÇO] e tem [ESTOQUE] sobrando"

var ListaDeProdutos = []
function SalvaItem() {
    let item = {
        Nome: document.getElementById('NomeItem').value,
        Categoria: document.getElementById('CategoriaItem').value,
        Preco: Number(document.getElementById('PrecoItem').value).toFixed(2),
        Estoque: Math.floor(Number(document.getElementById('EstoqueItem').value)),
    }
    if (item.Nome == '' || item.Categoria == '' || item.Preco == '' || item.Estoque == '') {
        alert("Informações inválidas, verifique se o campos foram preenchidos corretamente.")
        return 'Obrirado'
    }
    else {
        ListaDeProdutos.push(item)
        for (let contador = 0; contador < ListaDeProdutos.length; contador++) {
            console.log("\n")
            console.log(`O item ${ListaDeProdutos[contador].Nome} é da categoria ${ListaDeProdutos[contador].Categoria} e custa R$${ListaDeProdutos[contador].Preco} e tem ${ListaDeProdutos[contador].Estoque} sobrando.`)
        }
    }
    document.getElementById('NomeItem').value = ''
    document.getElementById('CategoriaItem').value = ''
    document.getElementById('PrecoItem').value = ''
    document.getElementById('EstoqueItem').value = ''
}

var itens = []
var soma = 0
function insereItem() {

    let produto = {
        Nome: document.getElementById('NomeProduto').value,
        Preco: Number(document.getElementById('valorProduto').value),
    }
    if (produto.Nome.length < 3 || produto.Nome == '') {
        alert("Nome do produto inválido!")
        document.getElementById('NomeProduto').value = ''
        document.getElementById('valorProduto').value = ''
        return
    }
    if (produto.Preco <= 0 || produto.Preco == "") {
        alert("Valor do produto inválido!")
        document.getElementById('NomeProduto').value = ''
        document.getElementById('valorProduto').value = ''
        return
    }

    itens.push(produto)
    for (let contador = 0; contador < itens.length; contador++) {
        console.log("\n")
        console.log(`O item ${itens[contador].Nome} custa R$${itens[contador].Preco.toFixed(2)} e foi adiconado a lista.`)
    }
    soma += Number(produto.Preco)
    console.log(`\nA somatória dos itens tem valor igual a R$${soma.toFixed(2)}`)
    document.getElementById('NomeProduto').value = ''
    document.getElementById('valorProduto').value = ''
}
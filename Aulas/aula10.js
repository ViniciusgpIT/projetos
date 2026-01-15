function adicionaItem() {
    let nome = document.getElementById("CampoNome").value
    let qnt = document.getElementById("CampoQuantidade").value

    if (Number(qnt) == 0) {
        itemHtml = `<li class = "vermelho">Item: ${nome} | Estoque: ${qnt}</li>`
        document.getElementById("listaEstoque").innerHTML += itemHtml
        document.getElementById("CampoNome").value = ''
        document.getElementById("CampoQuantidade").value = ''
        return
    }
    else if (Number(qnt) < 10) {
        itemHtml = `<li class = "amarelo">Item: ${nome} | Estoque: ${qnt}</li>`
        document.getElementById("listaEstoque").innerHTML += itemHtml
        document.getElementById("CampoNome").value = ''
        document.getElementById("CampoQuantidade").value = ''
        return
    }
    else if (Number(qnt) >= 10) {
        itemHtml = `<li class = "verde">Item: ${nome} | Estoque: ${qnt}</li>`
        document.getElementById("listaEstoque").innerHTML += itemHtml
        document.getElementById("CampoNome").value = ''
        document.getElementById("CampoQuantidade").value = ''
        return
    }
}

var listaMercado = [
    { item: 'Arroz', preco: 10.90 },
    { item: 'Feijão', preco: 8.90 },
    { item: 'Suco de uva natural', preco: 18.90 },
    { item: 'Açucar', preco: 5.90 },
    { item: 'Maça', preco: 4.90 },
    { item: 'Abacaxi', preco: 11.90 },
]

function mostrarListinha() {
    for (let i in listaMercado) {
        document.getElementById("listinha").innerHTML += `<li>Item: ${listaMercado[i].item} |  Preço: R$${listaMercado[i].preco}</li>`
    }
    for (let i of listaMercado) {
        console.log(i.item)
        console.log(i.preco)       
    }
}
//Item com estoque zerado mostrar vermelho
//Item com estoque menor que 10 mostrar em amarelo
//Item com estoque maior ou igual a 10 mostrar em verde
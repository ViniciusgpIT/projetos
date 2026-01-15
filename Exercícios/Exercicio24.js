class Produto {
    constructor(obj) {
        this.nome = obj.nomeProd
        this.estoque = obj.estoqueProd
        this.preco = obj.precoProd
    }

    repor(qtd) {
        this.estoque += qtd
    }

    vender(qtd) {
        if (this.estoque >= qtd) {
            this.estoque -= qtd
        }
    }
}

var produtos = []

function adicionaProduto() {
    let paraInserir = {
        nomeProd: document.getElementById('campoNomeProd').value,
        estoqueProd: Number(document.getElementById('campoEstoqueProd').value),
        precoProd: Number(document.getElementById('campoPrecoProd').value.replace(",", ".").trim()),
    }
    for (const i of produtos) {
        if (paraInserir.nomeProd == i.nome) {
            alert("Item já inserido anteriormente!")
            return
        }
    }
    let novoProd = new Produto(paraInserir)
    produtos.push(novoProd)
    geraTabelaProdutos()
}

function geraTabelaProdutos() {
    document.getElementById('corpoTabelaProdutos').innerHTML = ''
    for (let prodInd in produtos) {
        let linhaHtml = `
        <tr>
            <td style="border: 1px solid black;">${produtos[prodInd].nome}</td>
            <td style="border: 1px solid black;">${produtos[prodInd].estoque}</td>
             <td style="border: 1px solid black;">R$${produtos[prodInd].preco.toFixed(2)}</td>
             <td style="border: 1px solid black;">
             <button type="button" onclick="produtos[${prodInd}].vender(1);geraTabelaProdutos()">
             Vender 1 (${prodInd})
             </button>
             </td>
             <td style="border: 1px solid black;">
             <button type="button" onclick="produtos[${prodInd}].repor(5);geraTabelaProdutos()">
             Repor 5 (${prodInd})
             </button>
             </td>
        </tr>`
        document.getElementById('corpoTabelaProdutos').innerHTML += linhaHtml
    }
}
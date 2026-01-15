// \Crie uma aplicação em JavaScript para gerenciar e calcular informações de vendas utilizando classes
// Crie uma classe que represente um produto vendido, contendo propriedades numéricas como quantidade, preço unitário e desconto.
// A classe deve ter métodos que realizem cálculos com esses valores, por exemplo:
// calcular o valor total da venda,
// aplicar o desconto,
// calcular o valor final a pagar.
// Crie um formulário para inserir os dados de cada venda (nome do produto, quantidade, preço unitário e desconto).
// Ao enviar o formulário, crie uma instância da classe e adicione as informações a uma tabela, mostrando os resultados dos cálculos realizados pelos métodos.
// Exiba também um campo com a média de valores finais de todas as vendas cadastradas e o preço total

class Produto {
    constructor(obj) {
        this.nome = obj.nome
        this.quantidade = obj.quantidade
        this.valorUnitario = obj.valorUnitario
        this.valorFinal = 0
        this.desconto = 0
    }

    valorTotal() {
        this.valorFinal = Number(this.quantidade) * Number(this.valorUnitario)
    }

    aplicarDesconto() {
        this.desconto = this.quantidade * 0.005
    }
    calcularValorTotal() {
        this.valorFinal -= (this.valorFinal * this.desconto)
    }
}
var arrProdutos = []

function criaProduto() {
    let produto = {
        nome: document.getElementById("nomeProduto").value.trim(),
        quantidade: Math.floor(Number(document.getElementById("quantidadeProduto").value.replace(',','.'))),
        valorUnitario: Number(document.getElementById("preçoUniProduto").value.replace(',','.')),
    }

    if (produto.nome == '' || produto.quantidade == 0 || produto.valorUnitario == 0) {
        alert("Campo preenchido incorretamente.")
        return
    }

    let novoProduto = new Produto(produto)
    arrProdutos.push(novoProduto)

    let contVendas = 0

    for (const produto in arrProdutos) {
        arrProdutos[produto].valorTotal()
        arrProdutos[produto].aplicarDesconto()
        arrProdutos[produto].calcularValorTotal()
        contVendas += arrProdutos[produto].valorFinal
    }
    tabelaDeProdutos()
     document.getElementById("peDaTabela").innerHTML = `<tr>
            <td class='h5' colspan = "5" style="text-align: center;">O todal das vendas é de R$${contVendas.toFixed(2)}, 
            com uma média de R$${(contVendas/(arrProdutos).length).toFixed(2)} por venda.
            </td>
        </tr>`

}

function tabelaDeProdutos() {
    document.getElementById("corpoDaTabela").innerHTML = ''
    for (const produto in arrProdutos) {
        let linhaTabela = `<tr>
                <td>${arrProdutos[produto].nome}</td>
                <td>${arrProdutos[produto].quantidade}</td>
                <td>R$${(arrProdutos[produto].valorUnitario).toFixed(2)}</td>
                <td>${arrProdutos[produto].desconto * 100}%</td>
                <td>R$${(arrProdutos[produto].valorFinal).toFixed(2)}</td>
            </tr>`
        document.getElementById("corpoDaTabela").innerHTML += linhaTabela
    }
}
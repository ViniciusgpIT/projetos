// Crie uma aplicação em JavaScript para simular um sistema de loja online utilizando classes
// Crie uma classe Produto com propriedades como nome, preço e quantidade.
// Crie também uma classe Carrinho que armazene os produtos adicionados e tenha métodos para:
// adicionar um produto ao carrinho,
// calcular o preço total,
// exibir os itens adicionados.
// Crie um formulário para cadastrar novos produtos com suas informações.
// Ao enviar o formulário, os produtos devem aparecer em uma tabela.
// Cada linha da tabela deve ter um botão “Adicionar ao carrinho”, que ao ser clicado adiciona aquele produto à lista de compras.
// Abaixo da tabela, exiba a lista de itens no carrinho e o valor total atualizado.

var soma = 0;
class Produto {
    constructor(obj) {
        this.nome = obj.nome;
        this.preco = obj.preco;
        this.quantidade = obj.quantidade;
    }
}
class Carrinho {
    constructor() {
        this.produtos = [];
    }
    adicionarProdutoNoCarrinho(produto) {
        this.produtos.push(produto);
        document.getElementById("carrinho").innerHTML = "";
        document.getElementById("carrinho").innerHTML += `<h2 class="text-center" id="titulo-carrinho">Carrinho</h2>`;

        for (let index = 0; index < this.produtos.length; index++) {
            let htmlLi = `
                <div class="carrinho">
                  <li>${this.produtos[index].nome}</li>
                  <li>${this.produtos[index].preco} Reais Cada (x${this.produtos[index].quantidade}) = R$${Number(this.produtos[index].preco) * Number(this.produtos[index].quantidade).toFixed(2)}</li>
                  <li>=======================</li>
                </div>
            `;
            document.getElementById("carrinho").innerHTML += htmlLi;
        }
    }

    calcularPrecoTotal() {
        this.soma = 0;
        for (let index = 0; index < this.produtos.length; index++) {
            this.soma +=
                Number(this.produtos[index].preco) *
                Number(this.produtos[index].quantidade);
        }
        document.getElementById("carrinho").innerHTML += `<p class="totalCarrinho">Total em R$${this.soma.toFixed(2)}</p>`;
    }
}
var produtosProdutos = [];
var produtoNoCarrinho = new Carrinho();

function adicionarProdutoNaTabela() {
    document.getElementById("corpoDaTabela").innerHTML = "";
    let obj = {
        nome: document.getElementById("nomeProduto").value,
        preco: document.getElementById("preçoUniProduto").value,
        quantidade: document.getElementById("quantidadeProduto").value,
    };

    var produto = new Produto(obj);
    produtosProdutos.push(produto);
    for (let index = 0; index < produtosProdutos.length; index++) {
        document.getElementById("corpoTabela").innerHTML += `
        <td>${produtosProdutos[index].nome}</td>
        <td>${produtosProdutos[index].preco}</td>
        <td>${produtosProdutos[index].quantidade}</td>
        <td><button class="btn btn-dark" type="button" onclick="produtoNoCarrinho.adicionarProdutoNoCarrinho(produtosProdutos[${index}]);produtoNoCarrinho.calcularPrecoTotal()">Adicionar No Carrinho</button></td>
    `;
    }
}
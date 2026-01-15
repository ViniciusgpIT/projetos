function calcularTotal() {

    let nome = document.getElementById("nomeDoProduto").value
    let peso = Number(document.getElementById("quantidadeKilo").value).toFixed(2)
    let preco = Number(document.getElementById("precoPorKilo").value).toFixed(2)
    let total = (Number(peso) * Number(preco)).toFixed(2)

    alert(`Total para ${nome} é R$${total}`)
    return
}
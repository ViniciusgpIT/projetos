// Função para calcular o valor total a pagar por um produto vendido por peso
function calcularTotal() {
    // Obtém o nome do produto do campo de entrada
    let nome = document.getElementById("nomeDoProduto").value
    
    // Obtém a quantidade em quilos e formata para 2 casas decimais (converte para string)
    let peso = Number(document.getElementById("quantidadeKilo").value).toFixed(2)
    
    // Obtém o preço por quilo e formata para 2 casas decimais (converte para string)
    let preco = Number(document.getElementById("precoPorKilo").value).toFixed(2)
    
    // Calcula o total: converte peso e preço para número novamente e multiplica, depois formata para 2 casas decimais
    let total = (Number(peso) * Number(preco)).toFixed(2)

    // Exibe um alerta com o nome do produto e o valor total calculado
    alert(`Total para ${nome} é R$${total}`)
    
    // Retorno da função (sem valor)
    return
}
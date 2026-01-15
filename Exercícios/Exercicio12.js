



function PuxaScoreEemprestimo() {
    let score = Number(prompt("Informe o seu score:"))
    let emprestimo = Number(prompt("Digite o valor do empréstimo desejado:").replace(",", "."))
    console.log(analisarScore(score, emprestimo))
}
function analisarScore(score, emprestimo) {
    let cliente = {}
    if (score >= 800) {
        alert("Seu empréstimo foi aprovado!")
        cliente.score = score
        cliente.emprestimo = emprestimo
    }
    else if (score > 600) {
        alert("Análise de renda necessária:")
        let renda = Number(prompt("Informe sua renda:").replace(",", "."))
        let parcela = Number(prompt("Informe o valor de cada parcela:").replace(",", "."))
        cliente.score = score
        cliente.emprestimo = emprestimo
        cliente.rendaComParcela = analiseDeRenda(renda, parcela)
    }
    else if (score > 400) {
        alert("Análise manual necessária, por favor entre em contato com seu correto.")
        cliente.score = score
        cliente.emprestimo = emprestimo
    }
    else if (score < 400) {
        alert("Infelizmente, seu empréstimo foi recusado")
        cliente.score = score
        cliente.emprestimo = emprestimo
    }
    else {
        alert("Informação inválida!")
    }
    return cliente
}

function analiseDeRenda(renda, parcela) {
    let cliente = {}
    if (parcela <= (0.15 * renda)) {
        alert("Empréstimo aprovado!")
        cliente.renda = renda
        cliente.parcela = parcela
    }
    else if (parcela <= 0.3 * renda) {
        alert("Empréstimo aprovado com restrições.")
        cliente.renda = renda
        cliente.parcela = parcela
    }
    else if (parcela > (0.3 * renda)) {
        alert("Infelizmente, seu empréstimo foi recusado")
        cliente.renda = renda
        cliente.parcela = parcela
    }
    return cliente
}


// | Caso | Score | Renda (R\$) | Parcela (R\$) | Percentual da Renda | Resultado Esperado            |
// | ---- | ----- | ----------- | ------------- | ------------------- | ----------------------------- |
// | 1    | 820   | 0           | 0             | –                   | **Aprovado automaticamente**  |
// | 2    | 750   | 5000        | 600           | 12%                 | **Aprovado**                  |
// | 3    | 700   | 4000        | 800           | 20%                 | **Aprovado com restrições**   |
// | 4    | 650   | 6000        | 2500          | 41%                 | **Reprovado**                 |
// | 5    | 500   | 0           | 0             | –                   | **Análise manual necessária** |
// | 6    | 350   | 0           | 0             | –                   | **Reprovado automaticamente** |
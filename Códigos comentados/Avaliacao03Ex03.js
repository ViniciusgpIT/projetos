// Função para calcular e exibir o salário líquido do funcionário
function mostraSalario() {
    // Obtém e converte os valores dos campos para números
    let salario = Number(document.getElementById("Salario").value) // Salário bruto do funcionário
    let beneficio = Number(document.getElementById("valorBeneficio").value) // Valor dos benefícios
    let inss = Number(document.getElementById("Inss").value) // Percentual de desconto do INSS

    // Validação do campo salário: verifica se está vazio ou menor/igual a zero
    if (salario == '' || salario <= 0) {
        alert("O campo referente ao salário está preenchido de forma incorreta!")
    }
    // Validação do campo benefício: verifica se está vazio ou negativo
    if (beneficio == '' || beneficio < 0) {
        alert("O campo referente aos benefícios está preenchido de forma incorreta!")
    }
    // Validação do campo INSS: verifica se está vazio ou negativo
    if (inss == '' || inss < 0 || inss > 99) {
        alert("O campo referente ao desconto do INSS está preenchido de forma incorreta!")
    }

    // Cálculo do salário líquido:
    // 1. Soma salário + benefícios para obter o total bruto
    // 2. Calcula o desconto do INSS: (salario+beneficio) * (inss/100)
    // 3. Subtrai o desconto do total bruto
    // 4. toFixed(2) formata o resultado com 2 casas decimais
    let valorTotal = ((salario + beneficio) - ((salario + beneficio) * (inss / 100))).toFixed(2)

    // Exibe o resultado no elemento HTML com ID 'Total'
    document.getElementById('Total').innerText = `O salário final do funcionário é R$ ${valorTotal}`

    // Limpa os campos do formulário após o cálculo
    document.getElementById("Salario").value = '' // Limpa campo salário
    document.getElementById("valorBeneficio").value = '' // Limpa campo benefícios
    document.getElementById("Inss").value = '' // Limpa campo INSS
}
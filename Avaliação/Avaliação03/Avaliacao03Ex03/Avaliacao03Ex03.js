function mostraSalario() {
    let salario = Number(document.getElementById("Salario").value)
    let beneficio = Number(document.getElementById("valorBeneficio").value)
    let inss = Number(document.getElementById("Inss").value)

    if (salario == '' || salario <= 0) {
        alert("O campo referente ao salário está preenchido de forma incorreta!")
    }
    if (beneficio == '' || beneficio < 0) {
        alert("O campo referente aos benefícios está preenchido de forma incorreta!")
    }
    if (inss == '' || inss < 0) {
        alert("O campo referente ao desconto do INSS está preenchido de forma incorreta!")
    }
    let valorTotal = ((salario + beneficio) -((salario+beneficio)*(inss / 100))).toFixed(2)

    document.getElementById('Total').innerText = `O salário final do funcionário é R$ ${valorTotal}`
    document.getElementById("Salario").value = ''
    document.getElementById("valorBeneficio").value = ''
    document.getElementById("Inss").value = ''
}
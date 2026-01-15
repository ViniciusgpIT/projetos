var turmasItLindos = [
    ['Will', 'Roque', 'André', 'Deivid'],
    ['Vivi', 'Hugo', 'Rafa', 'Moacir'],
    ['Lucas', 'Julia', 'Vanderlei', 'Endrio'],
    ['Carol', 'Rafa', 'Luiz', 'Alex']
]

function PinheiroMlko() {

    for (let turma = 0; turma < turmasItLindos.length; turma++) {
        console.log("\n")

        for (let aluno = 0; aluno < turmasItLindos[turma].length; aluno++) {
            console.log(`A turma ${turma + 1} tem o aluno ${turmasItLindos[turma][aluno]}`)
        }

    }
}


//------------------------------------------------------------------------------------------------------------------------------------//
var turmasItLindos2 = [
    ['Will', 'Roque', 'André', 'Deivid'],
    ['Vivi', 'Hugo', 'Rafa', 'Moacir', 'Gabriel', 'Cristo', 'Guilherme'],
    ['Lucas', 'Julia', 'Vanderlei', 'Guilherme', 'Endrio'],
    ['Carol', 'Rafa', 'Luiz', 'Alex', 'Milena', 'Camila',]
]

function PinheiroMlko2() {

    for (let turma = 0; turma < turmasItLindos2.length; turma++) {

        console.log('\n')

        for (let aluno = 0; aluno < turmasItLindos2[turma].length; aluno++) {

            console.log(`A turma ${turma + 1} tem ${turmasItLindos2[turma][aluno]}`)
        }
    }
    return 'Quartou'
}

// Na fila do caixa rápido, você quer calcular rapidamente o total de sua compra. Crie uma função que:
// O usuário irá digitar até 15 valores de preços de produtos
// Caso o usuário digite FIM ou deixe a resposta vazia, pare de pedir mais produtos
// Calcule o valor total somando todos os preços
// Calcule a média de preços dos produtos

var valores = []
var soma = 0
var media = 0
function pegaValores() {

    for (let i = 0; i < 15; i++) {
        let valor = prompt("Insira os valores a serem somados").replace(",", ".").toLowerCase()
        if (valor == "fim" || valor == '') {
            break;
        }
        else {
            valores.push(Number(valor).toFixed(2))
        }
        soma += Number(valores[i])
    }
    media = (soma) / (valores.length)
    console.log(`A soma dos valores é ${soma}`)
    console.log(`A média dos valores é ${media}`)
    return "Obrigado!"
}
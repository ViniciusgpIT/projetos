//Função para fazer média de 4 números

function fazerMediaDe4() {
    var primeiraNota = Number(prompt("Informe a primeira nota: (mín=0 ; máx=10)").replace(",", "."))
    var segundaNota = Number(prompt("Informe a segunda nota: (mín=0 ; máx=10)").replace(",", "."))
    var terceiraNota = Number(prompt("Informe a terceira nota: (mín=0 ; máx=10)").replace(",", "."))
    var quartaNota = Number(prompt("Informe a quarta nota: (mín=0 ; máx=10)").replace(",", "."))

    var media = (primeiraNota + segundaNota + terceiraNota + quartaNota) / 4
    console.log(media)

    if (media >= 9) {
        alert("Aluno aprovado com mérito!!")
    }
    else if (media >= 6) {
        alert("Aluno aprovado com média: " + media)
    }
    else if (media >= 2) {
        alert("Aluno está de recuperação com média: " + media)
        var recuperacaoNota = Number(prompt("Informe a nota de recuperação:"))
        var notaFinal = (media + recuperacaoNota) / 2

        if (notaFinal >= 6) {
            alert("Aluno aprovado após recuperação com média:" + notaFinal)
        }
        else {
            alert("Aluno reprovado após recuperação com média: " + notaFinal)
        }
    }
    else {
        alert("Aluno está reprovado")
    }
}

//Função para realizar operações com 2 números

function operacoesCom2Nums() {
    let num1 = Number(prompt("Digite o primeiro número para a operação: ").replace(",", "."))
    let num2 = Number(prompt("Digite o segundo número para a operação: ").replace(",", "."))

    if ((isNaN(num1)) && (isNaN(num2))) {
        alert("Nenhum dos campos foi preenchido com números")
        return
    }
    else if (isNaN(num1)) {
        alert("Primeiro campo preenchido com não-números")
        return
    }
    else if (isNaN(num2)) {
        alert("Segundo campo preenchido com não-números")
        return
    }
    else {
        console.log("A soma é: " + (num1 + num2))
        console.log("A subtração é: " + (num1 - num2))
        console.log("A divisão é: " + (num1 / num2))
        console.log("A multiplicação é: " + (num1 * num2))
    }
    return
}

//Duas funçoes funcionando juntas

//mediaAluno recebe o texto do nome do aluno e as suas duas notas
//e retorna o texto completo chamando a função devolveMedia para ver seu status de
//aprovação ou reprovação
function mediaAluno(nomeAluno, nota1, nota2) {
    let passou = devolveMedia(nota1, nota2)
    return nomeAluno + "está " + passou
}
//devolveMedia recebe dois números e tira a média entre elas e volta a String aprovado
//ou reprovado dependendo do valor de média
function devolveMedia(x, y) {
    let media = (x + y) / 2
    if (media >= 6)
        return 'aprovado'
    else {
        return "reprovado"
    }
}

// Faça uma função que calcule o IMC do usuário, após o IMC calculado, consulte em outra
// função qual a categoria que aquele usuário se encontra

function classIMC() {
    let nomePaciente = prompt("Digite o nome do paciente")
    let peso = Number(prompt("Digite seu peso").replace(",", "."))
    let altura = Number(prompt("Digite sua altura").replace(",", "."))
    let classe = retornaIMC(peso, altura)
    let IMC = (peso / (altura * altura)).toFixed(2)
    alert(`${nomePaciente} está ${classe} e seu IMC é: ${IMC}`)
    return `${nomePaciente} está ${classe} e seu IMC é: ${IMC}`
}

function retornaIMC(kg, m) {
    let imc = (kg / (m * m))

    if (imc >= 40) {
        return "Obesidade grau III"
    }
    else if (imc > 35) {
        return "Obesidade grau II"
    }
    else if (imc > 30) {
        return "Obesidade grau I"
    }
    else if (imc > 25) {
        return "Sobrepeso"
    }
    else if (imc > 18.5) {
        return "Peso normal"
    }
    else {
        return "Abaixo do peso normal"
    }
}

// Sistema de Verificação de Acesso
// Crie uma função que verifica se uma pessoa pode acessar um recurso com base 
// nos seguintes critérios:
// Idade (deve ser 18 ou mais)
// Possui assinatura ativa (true/false) sim/nao
// É funcionário (true/false) sim/nao
// Dia da semana (acesso liberado apenas de segunda a sexta)

// Outra função deve retornar uma mensagem específica para cada combinação de condições, 
// incluindo:
// Acesso permitido para funcionários independentemente de outros critérios
// Acesso permitido para maiores de 18 anos com assinatura ativa em dias úteis
// Acesso negado para menores de 18 anos
// Acesso negado para não assinantes
// Acesso negado nos finais de semana para não funcionários

function verificaAcesso() {
    let funcionarioStatus = Boolean(Number(prompt("Caso seja funcionário, digite '1', do contrário, digite '0'")))
    let idade = Number(prompt("Informe sua idade: ").replace(",", "."))
    let assinaturaStatus = Boolean(Number(prompt("Caso sua assinatura esteja ativa, digite '1', do contrário, digite '0'")))
    const diaDaSemana = prompt("Informe o dia da semana:\n\nExemplo: Segunda ; Terça ; Quarta ; Quinta ; Sexta ;Sábado ; Domingo").toLowerCase()

    let autoriza = validacaoInfos(idade, assinaturaStatus, funcionarioStatus, diaDaSemana)
    return autoriza
}

function validacaoInfos(idade, assinaturaStatus, funcionarioStatus, diaDaSemana) {

    if (funcionarioStatus == (1)) {
        alert("Acesso permitido para funcionários independentemente de outros critérios")

    }
    else if (idade >= 18 && assinaturaStatus) {
        if (diaDaSemana === "sexta") {

            alert("Acesso permitido para maiores de 18 anos com assinatura ativa em dias úteis.")
        }
        else if (diaDaSemana === "quinta") {

            alert("Acesso permitido para maiores de 18 anos com assinatura ativa em dias úteis.")
        }
        else if (diaDaSemana === "quarta") {

            alert("Acesso permitido para maiores de 18 anos com assinatura ativa em dias úteis.")
        }
        else if (diaDaSemana === "terça") {

            alert("Acesso permitido para maiores de 18 anos com assinatura ativa em dias úteis.")
        }
        else if (diaDaSemana === "segunda") {

            alert("Acesso permitido para maiores de 18 anos com assinatura ativa em dias úteis.")
        }
        else {
            alert("Acesso negado nos finais de semana para não funcionários.")

        }
    }
    else if (idade >= 18 && assinaturaStatus == false) {
        alert("Acesso negado para não assinantes.")

    }
    else {
        alert("Acesso negado para menores de 18 anos.")

    }
}

//Correção
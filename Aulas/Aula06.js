//Funções

//Funções são blocos pré programados de código que executam ao serem chamados
//Isso deixa nosso código REUTILIZÁVEL

//Pegar 4 notas e fazer média


//Variável let - Existe somente em contexto específico e 
// morre quando seu contexto finaliza ou deixa de executar

function fazerMediaDe4() {
    let primeiraNota = Number(prompt("Informe a primeira nota: (mín=0 ; máx=10)").replace(",", "."))
    let segundaNota = Number(prompt("Informe a segunda nota: (mín=0 ; máx=10)").replace(",", "."))
    let terceiraNota = Number(prompt("Informe a terceira nota: (mín=0 ; máx=10)").replace(",", "."))
    let quartaNota = Number(prompt("Informe a quarta nota: (mín=0 ; máx=10)").replace(",", "."))

    const media = (primeiraNota + segundaNota + terceiraNota + quartaNota) / 4
    console.log(media)

    if (media >= 9) {
        alert("Aluno aprovado com mérito!!")
    }
    else if (media >= 6) {
        alert("Aluno aprovado com média: " + media)
    }
    else if (media >= 2) {
        alert("Aluno está de recuperação com média: " + media)
        let recuperacaoNota = Number(prompt("Informe a nota de recuperação:").replace(",", "."))
        const notaFinal = (media + recuperacaoNota) / 2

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
fazerMediaDe4()
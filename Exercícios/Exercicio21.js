// Crie uma página que mostre uma lista de alunos com suas médias e se estão aprovados ou reprovados
// Use um array de objetos com o nome dos alunos e suas notas.
// Ao clicar em um botão, a página deve exibir em uma lista o nome de cada aluno, sua média e o resultado (“Aprovado” ou “Reprovado”).
// Considere média maior ou igual a 7 como aprovado.
const alunos = [
    { nome: "Ana Souza", notas: [8, 7, 9] },
    { nome: "Carlos Pereira", notas: [5, 6, 4] },
    { nome: "Mariana Lima", notas: [9, 8, 10] },
    { nome: "Lucas Martins", notas: [6, 5, 7] },
    { nome: "Fernanda Oliveira", notas: [7, 8, 7] },
    { nome: "Ricardo Santos", notas: [4, 5, 6] },
    { nome: "Juliana Costa", notas: [10, 9, 10] },
    { nome: "Paulo Mendes", notas: [6, 7, 5] },
    { nome: "Camila Ribeiro", notas: [7, 7, 8] },
    { nome: "Eduardo Almeida", notas: [5, 6, 5] },
    { nome: "Sofia Carvalho", notas: [8, 9, 9] },
    { nome: "Felipe Nunes", notas: [6, 6, 7] },
    { nome: "Laura Barros", notas: [9, 8, 9] },
    { nome: "Mateus Correia", notas: [4, 5, 4] },
    { nome: "Isabela Castro", notas: [7, 6, 8] },
    { nome: "Gabriel Lima", notas: [5, 7, 6] },
    { nome: "Renata Azevedo", notas: [9, 9, 10] },
    { nome: "André Silva", notas: [6, 5, 5] },
    { nome: "Patrícia Gomes", notas: [8, 7, 8] },
    { nome: "Thiago Moreira", notas: [5, 4, 6] }
];

function mostrarMedias() {
    document.getElementById('mediaDeMedias').innerHTML = ''
    document.getElementById('medias').innerHTML = ''
    let somaMedias = 0
    let qntsMedias = 0
    let aprovados = 0
    let reprovados = 0
    let maiorMedia = {
        nota: 0,
        nome: "",
    }
    let menorMedia = {
        nota: 7,
        nome: "",
    }
    for (const i of alunos) {
        let media = ((i.notas[0] + i.notas[1] + i.notas[2]) / i.notas.length).toFixed(2)
        let situacao = ''
        if (media >= 7) {
            situacao = 'APROVADO!'
            aprovados++
        }
        else {
            situacao = 'REPROVADO!'
            reprovados++
        }
        document.getElementById('medias').innerHTML += `<li>${i.nome} teve média ${media} e está <b>${situacao}</b> </li>`
        somaMedias += Number(media)
        qntsMedias++
        if (media > maiorMedia.nota) {
            maiorMedia.nota = media
            maiorMedia.nome = i.nome
        }
        if (media < menorMedia.nota) {
            menorMedia.nota = media
            menorMedia.nome = i.nome
        }
    }
    let mediaDasMedias = Number(somaMedias / qntsMedias).toFixed(2)
    document.getElementById('mediaDeMedias').innerHTML = `A média das médias é igual a ${mediaDasMedias}.<br>
    Temos ${aprovados} alunos <b>aprovados</b>, ${reprovados} <b>reprovados</b>.<br>
    O(a) aluno(a) com a <b>maior média</b> foi ${maiorMedia.nome} com média de ${maiorMedia.nota}.<br>
    O(a) aluno(a) com a <b>menor média</b> foi ${menorMedia.nome} com média de ${menorMedia.nota}.`
}
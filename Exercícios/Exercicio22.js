const alunos = [
    { id: 1, nome: "Ana Souza" },
    { id: 2, nome: "Carlos Pereira" },
    { id: 3, nome: "Mariana Lima" },
    { id: 4, nome: "Lucas Martins" },
    { id: 5, nome: "Fernanda Oliveira" },
    { id: 6, nome: "Ricardo Santos" },
    { id: 7, nome: "Juliana Costa" },
    { id: 8, nome: "Paulo Mendes" },
    { id: 9, nome: "Camila Ribeiro" },
    { id: 10, nome: "Eduardo Almeida" }
];
const cursos = [
    { titulo: "JavaScript Básico", alunosId: [1, 2, 7] },
    { titulo: "HTML e CSS", alunosId: [1, 7, 9] },
    { titulo: "React Iniciante", alunosId: [2, 10] },
    { titulo: "Banco de Dados", alunosId: [3, 8] },
    { titulo: "JavaScript Avançado", alunosId: [3, 8] },
    { titulo: "Node.js", alunosId: [4, 9] },
    { titulo: "Lógica de Programação", alunosId: [5, 6] },
    { titulo: "React Avançado", alunosId: [5] },
    { titulo: "Python para Iniciantes", alunosId: [6] }
];
// Função para pesquisar os cursos em que um aluno está matriculado
function pesquisarCursos() {
    // Limpa os elementos HTML que mostrarão os resultados
    document.getElementById('osAlunos').innerHTML = ''
    document.getElementById('cursosEncontrados').innerHTML = ''

    // Variável para armazenar o ID do aluno encontrado
    let idAluno = 0

    // Obtém o nome do aluno digitado no campo de entrada
    let nomeAluno = document.getElementById('NomeAluno').value

    // Primeiro loop: procura o aluno pelo nome no array 'alunos'
    for (const i of alunos) {
        // Verifica se o nome do aluno atual corresponde ao nome pesquisado
        if (nomeAluno == i.nome) {
            idAluno = i.id // Armazena o ID do aluno encontrado
        }
    }

    // Verifica se o aluno não foi encontrado (ID ainda é 0)
    if (idAluno == 0) {
        alert('Aluno não encontrado!')
        return // Encerra a função se aluno não for encontrado
    }

    // Segundo loop: procura os cursos em que o aluno está matriculado
    for (const i of cursos) {
        // Verifica se o array 'alunosId' do curso inclui o ID do aluno
        if (i.alunosId.includes(idAluno)) {
            // Adiciona o título do curso à lista de cursos encontrados
            document.getElementById('cursosEncontrados').innerHTML += `<li>${i.titulo}</li>`
        }
    }

    // Verifica se nenhum curso foi encontrado para o aluno
    if ((document.getElementById('cursosEncontrados').innerHTML == '')) {
        alert(" Aluno não está matriculádo em nenhum curso!")
        return // Encerra a função se aluno não estiver em nenhum curso
    }

    // Exibe a mensagem indicando os cursos do aluno
    document.getElementById('osAlunos').innerHTML = `O aluno ${nomeAluno} está matriculado no(s) curso(s):`
}
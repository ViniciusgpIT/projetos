// Crie uma aplicação para gerenciar livros de uma biblioteca utilizando classes em JavaScript.
// Cada livro deve ter título, autor e um status de disponibilidade (disponível ou emprestado).
// A classe precisa ter 3 métodos que permitam:
// marcar o livro como emprestado,
// devolvê-lo,
// atualizar suas informações.
// Ao adicionar um livro pelo formulário, ele deve aparecer em uma tabela com botões para executar cada método.
// A tabela deve ser atualizada sempre que um método for acionado.

class Livros {
    constructor(obj) {
        this.titulo = obj.titulo
        this.autor = obj.autor
        this.disponibilidade = 'Disponível'
    }

    marcarEmprestado() {
        this.disponibilidade = 'Emprestado'
    }
    devolver() {
        this.disponibilidade = 'Disponível'
    }
    novaInfo() {
        this.titulo = prompt("Atualize o Título:").trim()
        this.autor = prompt("Atualize o Autor:").trim()
    }
}
var biblioteca = []

function adicionarLivro() {
    let livro = {
        titulo: (document.getElementById('livroTitulo').value).trim(),
        autor: (document.getElementById('livroAutor').value).trim(),
        disponibilidade: 'Disponível'
    }
    if (livro.titulo == '') {
        alert("Título não preenchido.")
        return
    }
    if (livro.autor == '') {
        alert("Autor não preenchido.")
        return
    }
    let livroNovo = new Livros(livro)
    biblioteca.push(livroNovo)
    imprimeTabela()
    // document.getElementById('livroTitulo').value = ''
    // document.getElementById('livroAutor').value = ''

}
function imprimeTabela() {

    document.getElementById('corpoDaTabela').innerHTML = ''

    for (const livro in biblioteca) {
        let tabelaHTML = `<tr>
            <td>${biblioteca[livro].titulo}</td>
            <td>${biblioteca[livro].autor}</td>
            <td>${biblioteca[livro].disponibilidade}</td>
            <td style="text-align: center;" class="btn-group" role="group" aria-label="Basic example">
            <button type="button" class="btn btn-secondary" onclick="biblioteca[${livro}].marcarEmprestado();imprimeTabela()">Emprestado</button>
            <button type="button" class="btn btn-secondary" onclick="biblioteca[${livro}].devolver();imprimeTabela()">Devolver Livro</button>
            <button type="button" class="btn btn-secondary" onclick="biblioteca[${livro}].novaInfo();imprimeTabela()">Alterar Informações</button>
            </td>
            </tr>
            `
            document.getElementById('corpoDaTabela').innerHTML += tabelaHTML
        }
        
    }
    // <td><button class="btn btn-outline-secondary" type="button" onclick="biblioteca[${livro}].marcarEmprestado();imprimeTabela()">Emprestado</button> </td>
    // <td><button class="btn btn-outline-secondary" type="button" onclick="biblioteca[${livro}].devolver();imprimeTabela()">Devolver Livro</button> </td>
    // <td><button class="btn btn-outline-secondary" type="button" onclick="biblioteca[${livro}].novaInfo();imprimeTabela()">Alterar Informações</button> </td>
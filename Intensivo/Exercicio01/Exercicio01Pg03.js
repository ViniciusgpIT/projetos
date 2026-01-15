// Página de Categorias
// Página separada para CRUD completo de categorias.
// Mostrar tabela com ID e Nome da Categoria.
// Permitir criar, editar e excluir categorias.
// Atualizar automaticamente a lista de categorias disponíveis na página de produtos.

function getCatg() {

    if (localStorage.length == '') {
        document.getElementById('botaoCategoria').onclick = criarCatg; getCatg
    }
    else if (localStorage.length == 1) {
        document.getElementById('botaoCategoria').onclick = editaCatg; getCatg
    }

    document.getElementById("corpoTabelaCategorias").innerHTML = ''

    let url = `http://localhost:3000/categorias`
    fetch(url).then(resp => resp.json()).then(data => {
        for (const i of data) {
            let linhaTabela = `
            <tr>
                    <td>${i.id}</td>
                    <td>${i.nome}</td>
                    <td><button class="btn btn-info" type="button" onclick="mudaForm('${i.id}')">Editar</button></td>
                    <td><button class="btn btn-info" type="button" onclick="DeletCatg('${i.id}')">Deletar</button></td>
                </tr>            
            `
            document.getElementById("corpoTabelaCategorias").innerHTML += linhaTabela
        }
    })
}
getCatg()

function criarCatg() {
    let i = {
        nome: document.getElementById('campoCategoria').value.trim(),
    }
    let erroForm = false
    document.querySelectorAll('input[type="text"]').forEach(input => {
        if (input.value == '') {
            Swal.fire({
                title: 'Erro',
                text: 'Dados preencidos de forma incorreta!',
                icon: 'error'
            })
            erroForm = true
            getCatg()
        }
    })
    if (erroForm == false) {
        let url = `http://localhost:3000/categorias`
        let config = {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(i)
        }
        fetch(url, config).then(resp => resp.json()).then(data => {
            Swal.fire({
                title: 'Sucesso',
                text: 'Categoria adicionado com sucesso!',
                icon: 'success'
            })
            getCatg()
        })
    }

}
function DeletCatg(idCatg) {
    Swal.fire({
        title: "Deseja deletar este Categoria?",
        text: "Não será possível restaurar este item posteriormente",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Deletar",
        cancelButtonText: "Não deletar",
    }).then((result) => {
        if (result.isConfirmed) {
            let url = `http://localhost:3000/categorias/${idCatg}`
            fetch(url, {
                method: `DELETE`
            }).then(resp => resp.json()).then(data => {
                getCatg()
            })
            Swal.fire({
                position: "top",
                title: "Categoria Deletado!",
                text: "O Categoria selecionado foi deletado com sucesso!",
                icon: "success"
            });
            return
        } else {
            Swal.fire({
                position: "top",
                title: "Categoria Não Deletado!",
                text: "O Categoria selecionado não foi deletado!",
                icon: "error"
            });
            getCatg()
        }
    });
}
function mudaForm(idCatg) {
    document.getElementById('botaoCategoria').innerText = 'Editar Categoria'
    localStorage.setItem('id', `${idCatg}`)

    let url = `http://localhost:3000/categorias/${idCatg}`
    fetch(url).then(resp => resp.json()).then(data => {
        document.getElementById('campoCategoria').value = data.nome

    })
    getCatg()
}


function editaCatg() {
    let idCatg = localStorage.getItem('id')
    let i = {
        nome: document.getElementById('campoCategoria').value.trim(),
    }
    document.querySelectorAll('input[type="text"]').forEach(input => {
        if (input.value == '') {
            Swal.fire({
                title: 'Erro',
                text: 'Dados preencidos de forma incorreta!',
                icon: 'error'
            })
            erroForm = true
            getCatg()
        }
    })
    let url = `http://localhost:3000/categorias/${idCatg}`
    let config = {
        method: 'PUT',
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(i)
    }
    fetch(url, config).then(resp => resp.json()).then(data => {
        localStorage.clear()
        document.getElementById('botaoCategoria').innerText = 'Criar Categoria'
        document.getElementById('botaoCategoria').onclick = criarCatg; getCatg
        getCatg()
    })
}


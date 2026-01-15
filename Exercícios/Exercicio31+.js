function getPessoas() {
    document.getElementById('corpoTabela').innerHTML = ''
    let url = `http://localhost:3000/pessoas`
    fetch(url).then(resp => resp.json()).then(data => {
        for (const i of data) {
            let linha = `
                <tr>
                    <td>${i.id}</td>
                    <td>${i.nome}</td>
                    <td>${i.email}</td>
                    <td>${i.telefone}</td>
                    <td>${i.idade}</td>
                    <td>${i.cidade}</td>
                    <td>${i.estado}</td>
                    <td><button type="button" onclick="mostrarFormularioDeEdicao('${i.id}')">Editar Pessoa</button></td>
                    <td><button type="button" onclick="deletaPessoas('${i.id}')">Deletar Pessoa</button></td>
                </tr>
                    `
            document.getElementById('corpoTabela').innerHTML += linha
        }
    })
}
getPessoas()
function deletaPessoas(idPessoa) {
    Swal.fire({
        title: "Deseja deletar este produto?",
        text: "Não será possível restaurar este item posteriormente",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Deletar",
        cancelButtonText: "Não deletar",
    }).then((result) => {
        if (result.isConfirmed) {
            let url = `http://localhost:3000/pessoas/${idPessoa}`
            fetch(url, {
                method: `DELETE`
            }).then(resp => resp.json()).then(data => {
                getProdutos()
                console.log(data)
            })
            Swal.fire({
                position: "top",
                title: "Item Deletado!",
                text: "O item selecionado foi deletado com sucesso!",
                icon: "success"
            });
            return
        } else {
            Swal.fire({
                position: "top",
                title: "Item Não Deletado!",
                text: "O item selecionado não foi deletado!",
                icon: "error"
            });
        }
        getPessoas()
    });
}
function criaEeditaPessoas(idEditPessoa) {
    let i = {
        nome: document.getElementById('campoNome').value.trim(),
        email: document.getElementById('campoEmail').value.trim(),
        telefone: Number(document.getElementById('campoTelefone').value),
        idade: Number(document.getElementById('campoIdade').value),
        cidade: document.getElementById('campoCidade').value.trim(),
        estado: document.getElementById('campoEstado').value.trim()
    }

    if (idEditPessoa == undefined) {
        idEditPessoa = ``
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
        }
    })
    if (erroForm == false && idEditPessoa == '') {
        let url = `http://localhost:3000/pessoas`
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
                text: 'Produto adicionado com sucesso!',
                icon: 'success'
            })
            getProdutos()
        })
    }
    else {
        let url = `http://localhost:3000/pessoas/${idEditPessoa}`
        let config = {
            method: 'PUT',
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(i)
        }
        fetch(url, config).then(resp => resp.json()).then(data => {
            getPessoas()
            idEditPessoa = undefined
        })
    }
}
var idEditPessoa = ''
function mostrarFormularioDeEdicao(idPessoa) {
    idEditPessoa = `${idPessoa}`
    let url = `http://localhost:3000/pessoas/${idEditPessoa}`
    fetch(url).then(resp => resp.json()).then(prod => {
        document.getElementById('campoNome').value = prod.nome
        document.getElementById('campoEmail').value = prod.email
        document.getElementById('campoTelefone').value = prod.telefone
        document.getElementById('campoIdade').value = prod.idade
        document.getElementById('campoCidade').value = prod.cidade
        document.getElementById('campoEstado').value = prod.estado
        document.getElementById('titulo').innerText = 'Edição de Pessoa'
    })
}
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
function criaPessoas() {
    let i = {
        nome: document.getElementById('campoNome').value.trim(),
        email: document.getElementById('campoEmail').value.trim(),
        telefone: Number(document.getElementById('campoTelefone').value),
        idade: Number(document.getElementById('campoIdade').value),
        cidade: document.getElementById('campoCidade').value.trim(),
        estado: document.getElementById('campoEstado').value.trim()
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
    // {
    //     if (i.nome == '') {
    //         Swal.fire("Campo Nome não preenchido!");
    //         return
    //     }
    //     if (isNaN(i.idade) || i.idade <= 0) {
    //         Swal.fire("Campo Idade preenchido de forma indevida!");
    //         return
    //     }
    //     if (isNaN(i.telefone) || i.telefone <= 0) {
    //         Swal.fire("Campo Telefone preenchido de forma indevida!");
    //         return
    //     }
    //     if (i.email == '') {
    //         Swal.fire("Campo Email não preenchido!");
    //         return
    //     }
    //     if (i.cidade == '') {
    //         Swal.fire("Campo Cidade não preenchido!");
    //         return
    //     }
    //     if (i.estado == '') {
    //         Swal.fire("Campo Estado não preenchido!");
    //         return
    //     }
    // }
        if(erroForm==fa){ let url = `http://localhost:3000/pessoas`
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
    })}
}
function editaPessoa() {
    let i = {
        nome: document.getElementById('campoEditNome').value.trim(),
        email: document.getElementById('campoEditEmail').value.trim(),
        telefone: document.getElementById('campoEditTelefone').value.trim(),
        idade: Number(document.getElementById('campoEditIdade').value),
        cidade: document.getElementById('campoEditCidade').value.trim(),
        estado: document.getElementById('campoEditEstado').value.trim()
    }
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
        document.getElementById("formularioEdicao").style = "none"
        idEditPessoa = undefined
    })
}
var idEditPessoa = ''
function mostrarFormularioDeEdicao(idPessoa) {
    idEditPessoa = `${idPessoa}`
    let url = `http://localhost:3000/pessoas/${idPessoa}`
    fetch(url).then(resp => resp.json()).then(prod => {
        document.getElementById('campoEditNome').value = prod.nome
        document.getElementById('campoEditEmail').value = prod.email
        document.getElementById('campoEditTelefone').value = prod.telefone
        document.getElementById('campoEditIdade').value = prod.idade
        document.getElementById('campoEditCidade').value = prod.cidade
        document.getElementById('campoEditEstado').value = prod.estado
        document.getElementById("formularioEdicao").style = "block"
    })
}
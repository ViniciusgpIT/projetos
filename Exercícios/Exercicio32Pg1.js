// Implemente uma interface para o CRUD completo de departamentos e seus funcionários
// Página de Departamentos (y)
// Exibir uma tabela com todos os departamentos. (y)
// Ter botões para Adicionar, Editar e Excluir. (y)
// Impedir a exclusão de um departamento que ainda tenha funcionários vinculados (y)
// Criar um formulário para cadastrar ou editar departamentos. (y)
// Validar que:
// O nome não esteja vazio.(y)
// O local tenha pelo menos 3 caracteres.(y)

function getDepartamentos() {
    document.getElementById("corpoTabelaDeparts").innerHTML = ''

    let url = `http://localhost:3000/departamentos`
    fetch(url).then(resp => resp.json()).then(data => {
        for (const i of data) {
            let linhaTabelaDeparts = `
            <tr>
                <td>${i.id}</td>
                <td>${i.nome}</td>
                <td>${i.local}</td>
                <td><button type="button" onclick="mostrarFormularioDeEdicao('${i.id}');document.getElementById('butaoEditCreat').innerText = 'Editar Empresa'">Editar</button></td>
                <td><button type="button" onclick="deletarDepartamento('${i.id}')">Deletar</button></td>
            </tr>
        `
            document.getElementById("corpoTabelaDeparts").innerHTML += linhaTabelaDeparts
        }
    })
}

getDepartamentos()

function deletarDepartamento(idDepartamento) {

    let urlFun = `http://localhost:3000/funcionarios?departamentoId=${idDepartamento}`
    fetch(urlFun).then(resp => resp.json()).then(data => {
        if (data.length != 0) {
            Swal.fire({
                title: "Empresa ainda contém funcionários!",
                text: "Não será possível deletar este departamento",
                icon: "error",
            })
        }
        else {
            Swal.fire({
                title: "Deseja deletar este produto?",
                text: "Não será possível restaurar este item posteriormente",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Deletar",
                cancelButtonText: "Não deletar",
            }).then((result) => {
                if (result.isConfirmed) {
                    let url = `http://localhost:3000/departamentos/${idDepartamento}`
                    fetch(url, {
                        method: `DELETE`
                    }).then(resp => resp.json()).then(data => {
                        getDepartamentos()
                        console.log(data)
                    })
                    Swal.fire({
                        position: "top",
                        title: "Departamento Deletado!",
                        text: "O Departamento selecionado foi deletado com sucesso!",
                        icon: "success"
                    });
                    return
                } else {
                    Swal.fire({
                        position: "top",
                        title: "Departamento Não Deletado!",
                        text: "O Departamento selecionado não foi deletado!",
                        icon: "error"
                    });
                }
            });
        }
        getDepartamentos()
    })
}

function criarEeditarEmpresa(idEditEmpresa) {
    document.getElementById('formEditOrCreat').style.visibility = 'visible'
    let i = {
        nome: document.getElementById('campoNomeEmpresa').value.trim(),
        local: document.getElementById('campoLocalEmpresa').value.trim(),
    }
    let erroForm = false
    document.querySelectorAll('input[type="text"]').forEach(input => {
        if (input.value == '' || (input.value).length < 3) {
            Swal.fire({
                title: 'Erro',
                text: 'Dados preencidos de forma incorreta!',
                icon: 'error'
            })
            erroForm = true
        }
    })
    if (erroForm == false && idEditEmpresa == '') {
        let url = `http://localhost:3000/departamentos`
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
            getDepartamentos()
        })
    }
    else if (idEditEmpresa != '') {
        document.getElementById("butaoEditCreat").innerText = "Editar Empresa"
        let url = `http://localhost:3000/departamentos/${idEditEmpresa}`
        let config = {
            method: 'PUT',
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(i)
        }
        fetch(url, config).then(resp => resp.json()).then(data => {
            idEditEmpresa = undefined
        })
    }
    document.getElementById('formEditOrCreat').style.visibility = 'hidden'
    getDepartamentos()
}
var idEditEmpresa = ''
function mostrarFormularioDeEdicao(idEmpresa) {
    document.getElementById('formEditOrCreat').style.visibility = 'visible'
    idEditEmpresa = `${idEmpresa}`
    let url = `http://localhost:3000/departamentos/${idEditEmpresa}`
    fetch(url).then(resp => resp.json()).then(prod => {
        if (prod.length > 0) {
            document.getElementById('campoNomeEmpresa').value = ''
            document.getElementById('campoLocalEmpresa').value = ''
        }
        else {
            document.getElementById('campoNomeEmpresa').value = prod.nome
            document.getElementById('campoLocalEmpresa').value = prod.local
        }
    })
}
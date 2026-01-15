// Página de Funcionários
// Exibir uma tabela listando:(y)
// Nome, Cargo, Salário e o Nome do Departamento correspondente.(y)
// Adicionar filtro por departamento na tabela de funcionários(y)
// Ter botões para Adicionar, Editar e Excluir funcionários.(y)
// Criar um formulário para cadastro / edição com validações:(y)
// Todos os campos obrigatórios.(y)
// O salário deve ser um número positivo.
// O departamento deve ser selecionado de uma lista de opções

function getFuncionarios() {
    document.getElementById('tabelaFuncionarios').style.visibility = "visible"
    let corpoTabela = document.getElementById("corpoTabelaDeparts")
    corpoTabela.innerHTML = ''
    let filtForm = document.getElementById("campoFiltDepart")
    let url = `http://localhost:3000/funcionarios`
    fetch(url).then(func => func.json()).then(funcionarios => {

        for (const i of funcionarios) {

            let urlB = `http://localhost:3000/departamentos/${i.departamentoId}`
            fetch(urlB).then(deprt => deprt.json()).then(departamentos => {

                {
                    filtForm.innerHTML += `
                    <option value="${i.departamentoId}">${departamentos.nome}</option>
                    `
                }

                if (filtForm.value == 0) {
                    let linhaTabelaDeparts = `
                    <tr>
                        <td>${i.id}</td>
                        <td>${i.nome}</td>
                        <td>${i.cargo}</td>
                        <td>${i.salario}</td>
                        <td>${departamentos.nome}</td>
                        <td><button type="button" onclick="mostrarFormularioDeEdicao('${i.id}','${departamentos.nome}');document.getElementById('butaoEditCreat').innerText = 'Editar Funcionário'">Editar</button></td>
                        <td><button type="button" onclick="deletarFuncionario('${i.id}')">Deletar</button></td>
                    </tr>
                `
                    corpoTabela.innerHTML += linhaTabelaDeparts
                }
                else if (departamentos.nome == filtForm.value) {
                    let linhaTabelaDeparts = `
                    <tr>
                        <td>${i.id}</td>
                        <td>${i.nome}</td>
                        <td>${i.cargo}</td>
                        <td>${i.salario}</td>
                        <td>${departamentos.nome}</td>
                        <td><button type="button" onclick="mostrarFormularioDeEdicao('${i.id}','${departamentos.nome}');document.getElementById('butaoEditCreat').innerText = 'Editar Funcionário'">Editar</button></td>
                        <td><button type="button" onclick="deletarFuncionario('${i.id}')">Deletar</button></td>
                    </tr>
                    `
                    corpoTabela.innerHTML += linhaTabelaDeparts
                }
            })
        }
    })
}
getFuncionarios()

function deletarFuncionario(idFuncionario) {
    document.getElementById('formEditOrCreat').style.visibility = 'hidden'
    Swal.fire({
        title: "Deseja deletar este funcionário?",
        text: "Não será possível restaurar este funcionário posteriormente",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Deletar",
        cancelButtonText: "Não deletar",
    }).then((result) => {
        if (result.isConfirmed) {
            let url = `http://localhost:3000/funcionarios/${idFuncionario}`
            fetch(url, {
                method: `DELETE`
            }).then(resp => resp.json()).then(data => {
                getFuncionarios()
                console.log(data)
            })
            Swal.fire({
                position: "top",
                title: "Funcionário Deletado!",
                text: "O Funcionário selecionado foi deletado com sucesso!",
                icon: "success"
            });
            return
        } else {
            Swal.fire({
                position: "top",
                title: "Funcionário Não Deletado!",
                text: "O Funcionário selecionado não foi deletado!",
                icon: "error"
            });
        }
    })
}
var idEditFuncionario = ''

function criarEeditarFuncionario(idEditFuncionario) {
    document.getElementById('formEditOrCreat').style.visibility = 'visible'

    let i = {
        nome: document.getElementById('campoNomeFuncionario').value.trim(),
        cargo: document.getElementById('campoCargoFuncionario').value.trim(),
        salario: document.getElementById('campoSalarioFuncionario').value.trim(),
        departamentoId: document.getElementById('campoDepartamentoFuncionario').value.trim(),
    }
    let erroForm = false
    // document.querySelectorAll('input[type="text"]#formEditOrCreat').forEach(input => {
    //     if (input.value == '' || (input.value).length < 3) {
    //         Swal.fire({
    //             title: 'Erro',
    //             text: 'Dados preencidos de forma incorreta!',
    //             icon: 'error'
    //         })
    //         erroForm = true
    //     }
    if (erroForm == false && idEditFuncionario == '') {
        let nomeDepartameto = i.departamentoId

        let url = `http://localhost:3000/departamentos?nome=${nomeDepartameto}`
        fetch(url).then(resp => resp.json()).then(data => {

            let urlFuncio = `http://localhost:3000/funcionarios?departamentoId=${data[0].id}`
            fetch(urlFuncio).then(res4 => res4.json()).then(dataF => {

                if (dataF.length == 0) {
                    Swal.fire({
                        title: 'Departamento não existente!',
                        text: 'Departamento não foi encontrado.',
                        icon: 'error'
                    })
                    return
                }
                i.departamentoId = data[0].id
                let config = {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(i),
                }
                let url2 = `http://localhost:3000/funcionarios/`
                fetch(url2, config).then(resp2 => resp2.json()).then(data => {
                    Swal.fire({
                        title: 'Sucesso',
                        text: 'Produto adicionado com sucesso!',
                        icon: 'success'
                    })
                    document.getElementById('formEditOrCreat').style.visibility = 'hidden'
                    getFuncionarios()
                })
            })
        })
    }
    else if (idEditFuncionario != '') {
        let nomeDepartameto = i.departamentoId
        document.getElementById("butaoEditCreat").innerText = "Editar Funcionário"
        document.getElementById("tituloForm").innerText = "Fomulário de edição de Funcionário"
        let url = `http://localhost:3000/funcionarios/${idEditFuncionario}`
        let url2 = `http://localhost:3000/departamentos?nome=${nomeDepartameto}`
        fetch(url2).then(resp => resp.json()).then(data => {
            i.departamentoId = data[0].id
            let config = {
                method: 'PUT',
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(i)
            }
            fetch(url, config).then(resp => resp.json()).then(data => {
                idEditFuncionario = undefined
                document.getElementById('formEditOrCreat').style.visibility = 'hidden'
                getFuncionarios()
            })
        })
    }
}


function mostrarFormularioDeEdicao(idFuncionario, nome) {
    document.getElementById('formEditOrCreat').style.visibility = 'visible'
    idEditFuncionario = `${idFuncionario}`
    let url = `http://localhost:3000/funcionarios/${idEditFuncionario}`
    fetch(url).then(resp => resp.json()).then(prod => {
        if (prod.length > 0) {
            document.getElementById('campoNomeFuncionario').value = ''
            document.getElementById('campoCargoFuncionario').value = ''
            document.getElementById('campoSalarioFuncionario').value = ''
            document.getElementById('campoDepartamentoFuncionario').value = ''
        }
        else {
            document.getElementById('campoNomeFuncionario').value = prod.nome
            document.getElementById('campoCargoFuncionario').value = prod.cargo
            document.getElementById('campoSalarioFuncionario').value = prod.salario
            document.getElementById('campoDepartamentoFuncionario').value = nome
        }
    })
}
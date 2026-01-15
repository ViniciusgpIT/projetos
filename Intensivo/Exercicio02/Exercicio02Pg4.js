// Página de Mentores
// CRUD completo no endpoint /mentores.(y)
// Campos obrigatórios:
// Nome(y)
// Especialidade(y)
// E-mail(y)
// Experiência (anos)(y)
// Em cada linha da tabela, deve haver um botão "Ver Detalhes", que leva para uma página de informações completas do mentor com todos os seus cursos.(y)

function getMent() {

    if (localStorage.length == '') {
        document.getElementById('botaoMentor').onclick = criarMent; getMent
    }
    else if (localStorage.length == 1) {
        document.getElementById('botaoMentor').onclick = editaMent; getMent
    }

    document.getElementById("corpoTabelaMentores").innerHTML = ''

    let url = `http://localhost:3000/mentores`
    fetch(url).then(resp => resp.json()).then(data => {
        for (const i of data) {
            let linhaTabela = `
                <tr>
                    <td>${i.id}</td>
                    <td>${i.nome}</td>
                    <td>${i.especialidade}</td>
                    <td>${i.email}</td>
                    <td>${i.experiencia}</td>
                    <td class="btn-group" role="group"><button type="button" class="btn btn-info" onclick="mudaForm('${i.id}')">Editar</button>
                    <button type="button" class="btn btn-info" onclick="DeletCatg('${i.id}')">Deletar</button>
                    <button type="button" class="btn btn-info" onclick="window.location = './Exercicio02Pg5.html'; localStorage.setItem('id', '${i.id}')">Informações</button>                    
                    </td>
                </tr>`
            document.getElementById("corpoTabelaMentores").innerHTML += linhaTabela
        }
    })
}
getMent()

function criarMent() {
    let i = {
        nome: document.getElementById('campoNomeMentor').value.trim(),
        especialidade: document.getElementById('campoEspecialidadeMentor').value.trim(),
        email: document.getElementById('campoEmailMentor').value.trim(),
        experiencia: document.getElementById('campoAnosMentor').value.trim(),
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
            getMent()
        }
    })
    if (erroForm == false) {
        let url = `http://localhost:3000/mentores`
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
                text: 'mentore adicionado com sucesso!',
                icon: 'success'
            })
            getMent()
        })
    }

}
function DeletCatg(idCatg) {
    Swal.fire({
        title: "Deseja deletar este mentor?",
        text: "Não será possível restaurar este item posteriormente",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Deletar",
        cancelButtonText: "Não deletar",
    }).then((result) => {
        if (result.isConfirmed) {
            let url = `http://localhost:3000/mentores/${idCatg}`
            fetch(url, {
                method: `DELETE`
            }).then(resp => resp.json()).then(data => {
                getMent()
            })
            Swal.fire({
                position: "top",
                title: "Mentor Deletado!",
                text: "O mentor selecionado foi deletado com sucesso!",
                icon: "success"
            });
            return
        } else {
            Swal.fire({
                position: "top",
                title: "Mentor Não Deletado!",
                text: "O Mentor selecionado não foi deletado!",
                icon: "error"
            });
            getMent()
        }
    });
}
function mudaForm(idCatg) {
    document.getElementById('botaoMentor').innerText = 'Editar Mentor'
    localStorage.setItem('id', `${idCatg}`)

    let url = `http://localhost:3000/mentores/${idCatg}`
    fetch(url).then(resp => resp.json()).then(data => {
        document.getElementById('campoNomeMentor').value = data.nome
        document.getElementById('campoEspecialidadeMentor').value = data.especialidade
        document.getElementById('campoEmailMentor').value = data.email
        document.getElementById('campoAnosMentor').value = data.experiencia

    })
    getMent()
}


function editaMent() {
    let idCatg = localStorage.getItem('id')
    let i = {
        nome: document.getElementById('campoNomeMentor').value.trim(),
        especialidade: document.getElementById('campoEspecialidadeMentor').value.trim(),
        email: document.getElementById('campoEmailMentor').value.trim(),
        experiencia: document.getElementById('campoAnosMentor').value.trim(),
    }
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
    let url = `http://localhost:3000/mentores/${idCatg}`
    let config = {
        method: 'PUT',
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(i)
    }
    fetch(url, config).then(resp => resp.json()).then(data => {
    })
    localStorage.clear()
    document.getElementById('botaoMentor').innerText = 'Criar Maentor'
    document.getElementById('botaoMentor').onclick = criarMent; getMent
    getMent()
}
// Página de Formulário – Criar/Editar Curso
// Deve permitir criar e editar cursos no endpoint /cursos.
// Campos obrigatórios:
// Título(y)
// Categoria (selecionada de /categorias)(y)
// Mentor (selecionado de /mentores)(y)
// Preço(y)
// Carga horária(y)
// Nível (iniciante, intermediário, avançado)(y)
// Validações obrigatórias:
// Todos os campos devem ser preenchidos(y)
// O título deve ter pelo menos 3 caracteres(y)
// O preço e carga horária devem ser números positivos
// Ao salvar, retornar à lista principal de cursos.

function getForm() {
    if (localStorage.length == 0) {
        document.getElementById('formCriaOuEdita').style.visibility = 'visible'
        document.getElementById('tituloForm').innerText = 'Criação de Cursos'

        // Carrega ambos os endpoints simultaneamente
        Promise.all([
            fetch('http://localhost:3000/categorias/').then(res => res.json()),
            fetch('http://localhost:3000/mentores/').then(res => res.json())
        ]).then(([categorias, mentores]) => {
            
            // Preenche o select de categorias
            const selectCategoria = document.getElementById('campoCategoriaCurso');
            selectCategoria.innerHTML = ''; // Limpa opções existentes
            categorias.forEach(categoria => {
                selectCategoria.innerHTML += `<option value='${categoria.id}'>${categoria.nome}</option>`;
            });

            // Preenche o select de mentores
            const selectMentor = document.getElementById('campoMentorCurso');
            if (selectMentor) {
                selectMentor.innerHTML = '';
                mentores.forEach(mentor => {
                    selectMentor.innerHTML += `<option value='${mentor.id}'>${mentor.nome}</option>`;
                });
            }
        })
        document.getElementById('formCriaOuEdita').insertAdjacentHTML('beforeend', `
                    <button type="button" class="btn btn-primary" onclick="criaCurso()">Criar Produto</button>
                `)
    }
    else if (localStorage.length == 3) {
        document.getElementById('formCriaOuEdita').style.visibility = 'visible'
        document.getElementById('tituloForm').innerText = 'Edição de Curso (Cuidado para não esquecer de selecionar as opções dos campos!!!)'
        let mentId = localStorage.getItem('mentorId')
        let catgId = localStorage.getItem('categoriaId')
        // Carrega ambos os endpoints simultaneamente
        Promise.all([
            fetch('http://localhost:3000/categorias/').then(res => res.json()),
            fetch('http://localhost:3000/mentores/').then(res => res.json())
        ]).then(([categorias, mentores]) => {

            // Preenche o select de categorias
            const selectCategoria = document.getElementById('campoCategoriaCurso');
            selectCategoria.innerHTML = ''; // Limpa opções existentes
            categorias.forEach(categoria => {
                selectCategoria.innerHTML += `<option value='${categoria.id}'>${categoria.nome}</option>`;
            });

            // Preenche o select de mentores
            const selectMentor = document.getElementById('campoMentorCurso');
            if (selectMentor) {
                selectMentor.innerHTML = ''; // Limpa opções existentes
                mentores.forEach(mentor => {
                    selectMentor.innerHTML += `<option value='${mentor.id}'>${mentor.nome}</option>`;
                });
            }

            let url = `http://localhost:3000/cursos?mentorId=${mentId}&categoriaId=${catgId}`
            fetch(url).then(resp => resp.json()).then(curso => {

                document.getElementById('campoTituloCurso').value = curso[0].titulo
                document.getElementById('campoPrecoCurso').value = curso[0].preco
                document.getElementById('campoCHCurso').value = curso[0].cargaHoraria
                document.getElementById('formCriaOuEdita').insertAdjacentHTML('beforeend', `
                    <button type="button" class="btn btn-primary" onclick="editaCurso()">Editar Curso</button>
                `)
            })
        })
    }
}
getForm()

function criaCurso() {

    let i = {
        titulo: document.getElementById('campoTituloCurso').value.trim(),
        categoriaId: document.getElementById('campoCategoriaCurso').value,
        preco: document.getElementById('campoPrecoCurso').value,
        mentorId: document.getElementById('campoMentorCurso').value,
        nivel: document.getElementById('campoNivelCurso').value,
        cargaHoraria: document.getElementById('campoCHCurso').value
    }
    let erroForm = false
    document.querySelectorAll('input[type="number"]').forEach(input => {
        if (input.value <= 0) {
            erroForm = true
        }
    })
    document.querySelectorAll('input[type="text"]').forEach(input => {
        if (input.value == '' || (input.value).length < 3) {
            erroForm = true
        }
    })
    if (erroForm == false) {
        let url = `http://localhost:3000/cursos`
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
                text: 'Curso adicionado com sucesso!',
                icon: 'success'
            }).then(
                window.location = './Exercicio02Pg1.html')
        })
    }
    else {
        Swal.fire({
            title: 'Erro',
            text: 'Dados preencidos de forma incorreta!',
            icon: 'error'
        }).then(
            window.location = './Exercicio02Pg1.html')
    }
}

function editaCurso() {
    let i = {
        titulo: document.getElementById('campoTituloCurso').value.trim(),
        categoriaId: document.getElementById('campoCategoriaCurso').value,
        preco: Number(document.getElementById('campoPrecoCurso').value).toFixed(2),
        mentorId: document.getElementById('campoMentorCurso').value,
        nivel: document.getElementById('campoNivelCurso').value,
        cargaHoraria: document.getElementById('campoCHCurso').value
    }
    document.querySelectorAll('input[type="number"]').forEach(input => {
        if (input.value <= 0) {
            Swal.fire({
                title: 'Erro',
                text: 'Dados preencidos de forma incorreta!',
                icon: 'error'
            })
            erroForm = true
        }
    })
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
    let url = `http://localhost:3000/cursos/${localStorage.getItem("id")}`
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
    window.location = './Exercicio02Pg1.html'
}

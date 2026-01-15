// Exercício 02
// Crie uma aplicação web de administração para uma plataforma de cursos online. Utilize bootstrap e estilizações nas páginas do sistema.

// Página Principal – Cursos
// Exibir uma tabela com todos os cursos, mostrando:(y)
// ID, Título, Categoria, Mentor, Preço, Carga Horária, Nível e ações (Editar / Excluir).(y)
// Ter botões para:
// Adicionar novo curso(y)
// Gerenciar Categorias(y)
// Gerenciar Mentores(y)
// Permitir filtro por categoria e filtro por mentor.(y)
// Exibir um pequeno resumo abaixo da tabela:(y)
// Quantidade total de cursos(y)
// Preço médio(y)
// Carga horária média(y)

function getCursos() {
    document.getElementById("corpoTabelaCursos").innerHTML = ''
    let nomeFiltroCatg = document.getElementById("filtroCategoria").value.trim()
    let IdCatgFilt = ''
    let nomeFiltroMent = document.getElementById("filtroMentor").value.trim()
    let IdMentFilt = ''
    let url2 = `http://localhost:3000/categorias/`
    fetch(url2).then(resp2 => resp2.json()).then(data2 => {
        // Criar um mapa para busca rápida das categorias
        const categoriasMap = new Map()
        console.log(categoriasMap)
        data2.forEach(categoria => {
            categoriasMap.set(categoria.id, categoria.nome)
            if (categoria.nome == nomeFiltroCatg) {
                IdCatgFilt = categoria.id
            }
        })
        let url3 = `http://localhost:3000/mentores/`
        fetch(url3).then(resp3 => resp3.json()).then(data3 => {
            // Criar um mapa para busca rápida das mentores
            const mentoresMap = new Map()
            console.log(mentoresMap)
            data3.forEach(mentor => {
                mentoresMap.set(mentor.id, mentor.nome)
                if (mentor.nome == nomeFiltroMent) {
                    IdMentFilt = mentor.id
                }
            })
            let url4 = `http://localhost:3000/cursos/`
            fetch(url4).then(resp4 => resp4.json()).then(data4 => {
                // Criar um mapa para busca rápida das nivels
                const nivelsMap = new Map()
                console.log(nivelsMap)
                data4.forEach(nivel => {
                    nivelsMap.set(nivel.nivel, nivel.nivel)
                    if (nivel.nivel == nomeFiltroMent) {
                        IdMentFilt = nivel.nivel
                    }
                })

                let url = `http://localhost:3000/cursos`
                if (IdCatgFilt != '') {
                    url += `?categoriaId=${IdCatgFilt}`
                }
                if (IdMentFilt != '') {
                    url += `?mentorId=${IdMentFilt}`
                }
                
                let contCursos = 0
                let somaPreco = 0
                let somaCH = 0
                for (const i of data4) {
                    // Buscar o nome da categoria usando o ID
                    const nomeCategoria = categoriasMap.get(i.categoriaId)
                    // Buscar o nome do mentor usando o ID
                    const nomeMentor = mentoresMap.get(i.mentorId)
                    const nomeNivel = nivelsMap.get(i.nivel)
                    let linhaTabelaProd = `<tr>
                        <td class="col-1">${i.id}</td>
                        <td class="col-2">${i.titulo}</td>
                        <td class="col-2">${nomeCategoria}</td>
                        <td class="col-2">${(nomeMentor)}</td>
                        <td class="col-1">R$${(i.preco)}</td>
                        <td class="col-1">${i.cargaHoraria}hrs</td>
                        <td class="col-2">${nomeNivel}</td>
                        <td class="btn-group" role="group">
                            <button type="button" class="btn btn-info" onclick="localStorage.setItem('id','${i.id}');localStorage.setItem('mentorId','${i.mentorId}');localStorage.setItem('categoriaId','${i.categoriaId}'); window.location='./Exercicio02Pg2.html'">Editar</button>
                            <button type="button" class="btn btn-info" onclick="DeletCursos('${i.id}');">Deletar</button>
                        </td>
                        </tr>`
                    somaPreco += i.preco
                    contCursos++
                    somaCH += i.cargaHoraria
                    document.getElementById("corpoTabelaCursos").innerHTML += linhaTabelaProd
                }
                if (document.getElementById("corpoTabelaCursos").innerHTML == '') {
                    Swal.fire({
                        position: "top",
                        title: "Sem Resultados",
                        text: "Não encontramos o que está procurando, cheque a filtragem!",
                        icon: "error"
                    });
                }
                let mediaPreco = somaPreco / contCursos
                let mediaCH = somaCH / contCursos
                document.getElementById('infosTabela').innerText = `${contCursos} Cursos. || A média dos preços é de R$${mediaPreco.toFixed(2)}.|| A média da Carga Horária é de ${mediaCH} Horas.`
            })
        })
    })
}
getCursos()

function DeletCursos(idCurso) {
    Swal.fire({
        title: "Deseja deletar este Curso?",
        text: "Não será possível restaurar este item posteriormente",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Deletar",
        cancelButtonText: "Não deletar",
    }).then((result) => {
        if (result.isConfirmed) {
            let url = `http://localhost:3000/cursos/${idCurso}`
            fetch(url, {
                method: `DELETE`
            }).then(resp => resp.json()).then(data => {
                getCursos()
                console.log(data)
            })
            Swal.fire({
                position: "top",
                title: "Curso Deletado!",
                text: "O Curso selecionado foi deletado com sucesso!",
                icon: "success"
            });
            return
        } else {
            Swal.fire({
                position: "top",
                title: "Curso Não Deletado!",
                text: "O Curso selecionado não foi deletado!",
                icon: "error"
            });
            getCursos()
        }
    });
}
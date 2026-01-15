// Página de Detalhes do Mentor
// Exibir todas as informações do mentor.(y)
// Mostrar uma tabela com todos os cursos ministrados por ele (relacionando o mentorId nos cursos).(y)
// Exibir também:
// Total de cursos do mentor(y)
// Média de preço dos cursos dele
// Carga horária total somada

function getCursosMent() {
    let idMent = localStorage.getItem('id')

    Promise.all([
        fetch(`http://localhost:3000/cursos?mentorId=${idMent}`).then(res => res.json()),
        fetch(`http://localhost:3000/mentores/${idMent}`).then(res => res.json()),
        fetch(`http://localhost:3000/categorias/`).then(res => res.json())
    ]).then(([cursos, mentor, categorias]) => {

        const categoriasMap = new Map()
        categorias.forEach(categoria => {
            categoriasMap.set(categoria.id, categoria.nome)
        })
        
        document.getElementById('infosMent').innerText = `ID: ${idMent} || Nome: ${mentor.nome} || Especialidade: ${mentor.especialidade} || E-mail: ${mentor.email} || Anos de Experiência: ${mentor.experiencia}`
        let somaCursos = 0
        let somaPreco = 0
        let somaCH = 0
        for (const i of cursos) {

            const nomeCategoria = categoriasMap.get(i.categoriaId)

            let linhaTabela = `
                <tr>
                    <td>${i.id}</td>
                    <td>${i.titulo}</td>
                    <td>${nomeCategoria}</td>
                    <td>${mentor.nome}</td>
                    <td>R$${i.preco}</td>
                    <td>${i.cargaHoraria}</td>
                    <td>${i.nivel}</td>
                </tr>
            `
            somaCH += Number(i.cargaHoraria)
            somaPreco += Number(i.preco)
            somaCursos++
            document.getElementById('corpoTabela').innerHTML += linhaTabela
        }
        let mediaPreco = Number(somaPreco / somaCursos)
        document.getElementById('infosMent').innerText += `|| Total de Cursos Ministrados: ${somaCursos} || Média de Preço: R$ ${mediaPreco} || Carga Horária Total de ${somaCH} horas.`

    })
}
getCursosMent()
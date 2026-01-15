var listaDeEventos = [
]

function agendar() {
    document.getElementById("listaDeEventos").innerHTML = ''

    let titulo = document.getElementById("titulo").value
    let data = document.getElementById("data").value
    let hora = (document.getElementById('hora').value).split(':')
    let dataSplit = data.split('-')
    let dataDate = new Date(dataSplit[0], dataSplit[1] - 1, dataSplit[2], hora[0], hora[1])
    let dataBR = dataDate.toLocaleDateString('pt-BR')
    let hoje = new Date()
    let hojeSplit = hoje.toLocaleDateString('pt-BR').split('/')
    if (titulo == '') {
        alert("Campo 'título' vazio!")
        return
    }
    if (data == '') {
        alert("Campo 'data' vazio!")
        return
    }
    if (hora == '') {
        alert("Campo 'hora' vazio!")
        return
    }
    if (dataSplit[0] < hojeSplit[2]) {
        alert('Não é possivel agendar um evento no passado!')
        return
    }
    if (dataSplit[0] == hojeSplit[2]) {
        if (dataSplit[1] < hojeSplit[1]) {
            alert('Não é possivel agendar um evento no passado!')
            return
        }
        if (dataSplit[1] == hojeSplit[1]) {
            if (dataSplit[2] < hojeSplit[0]) {
                alert('Não é possivel agendar um evento no passado!')
                return
            }
        }
    }
    let dataObj = {
        tituloDoEvento: String(titulo),
        dataDoEvento: `${dataBR} às ${hora[0]}:${hora[1]}`,
        dias: 0
    }
    let diasAte = ((dataDate - hoje) / (1000 * 60 * 60 * 24)).toFixed(0)
    dataObj.dias = diasAte
    for (const i of listaDeEventos) {

        if ((i.tituloDoEvento).includes(dataObj.tituloDoEvento)) {
            alert("Evento com mesmo nome já listado!")
            for (const i of listaDeEventos) {
                document.getElementById("listaDeEventos").innerHTML += `<li>Título do Evento: ${i.tituloDoEvento} || Data: ${i.dataDoEvento} || Faltam ${i.dias} até o evento.</li>`

            }
            return
        }
    }
    listaDeEventos.push(dataObj)

    for (const i of listaDeEventos) {
        document.getElementById("listaDeEventos").innerHTML += `<li>Título do Evento: ${i.tituloDoEvento} || Data: ${i.dataDoEvento} || Faltam ${i.dias} até o evento.</li>`

    }
}
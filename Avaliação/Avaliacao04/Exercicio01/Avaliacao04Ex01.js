const eventos = [
    {
        titulo: "Workshop de JavaScript",
        descricao: "Evento introdutório sobre fundamentos do JS para iniciantes.",
        data: "2025-10-05T14:00:00Z"
    },
    {
        titulo: "Conferência Front-End",
        descricao: "Palestras sobre as principais tendências do desenvolvimento web.",
        data: "2025-01-12T18:30:00Z"
    },
    {
        titulo: "Bootcamp React",
        descricao: "Treinamento intensivo em React e desenvolvimento de SPAs.",
        data: "2025-09-30T13:00:00Z"
    },
    {
        titulo: "Hackathon de Inovação",
        descricao: "Competição de desenvolvimento com foco em soluções criativas.",
        data: "2025-12-01T09:00:00Z"
    },
    {
        titulo: "Meetup de DevOps",
        descricao: "Encontro para discutir práticas modernas de DevOps e CI/CD.",
        data: "2026-01-15T17:00:00Z"
    },
    {
        titulo: "Tech Summit 2025",
        descricao: "Evento anual com palestras de líderes da indústria de tecnologia.",
        data: "2025-10-20T10:00:00Z"
    },
    {
        titulo: "Workshop de Banco de Dados",
        descricao: "Aprofundamento em modelagem de dados e otimização de queries.",
        data: "2025-07-25T15:00:00Z"
    },
    {
        titulo: "Web Performance Day",
        descricao: "Sessões sobre otimização de sites e melhoria de performance.",
        data: "2025-12-10T16:00:00Z"
    },
    {
        titulo: "Semana do Backend",
        descricao: "Série de palestras e workshops focados em desenvolvimento backend.",
        data: "2025-10-08T09:30:00Z"
    },
    {
        titulo: "Encontro de Comunidades Tech",
        descricao: "Reunião de várias comunidades de tecnologia para networking.",
        data: "2025-11-05T19:00:00Z"
    }
];

function listarEventos() {
    let hoje = new Date().toISOString()
    hoje = new Date(hoje).toLocaleDateString()
    hojeSplitado = hoje.split('/')


    for (const i of eventos) {
        let data = new Date(i.data)
        let dataBR = data.toLocaleDateString()
        dataSplitada = dataBR.split('/')

        if ((dataSplitada[2] - hojeSplitado[2]) > 0) {
            document.getElementById('lista').innerHTML += `<li> Titúlo:${i.titulo} || Descrição: ${i.descricao} || Data: ${dataBR} ${data.getHours()}:${data.getMinutes()}.</li>`
        }
        if ((dataSplitada[2] - hojeSplitado[2]) == 0) {
            if ((dataSplitada[1] - hojeSplitado[1]) > 0) {
                document.getElementById('lista').innerHTML += `<li> Titúlo:${i.titulo} || Descrição: ${i.descricao} || Data: ${dataBR} ${data.getHours()}:${data.getMinutes()}.</li>`
            }
            if ((dataSplitada[1] - hojeSplitado[1]) == 0) {
                if ((dataSplitada[0] - hojeSplitado[0]) > 0) {
                    document.getElementById('lista').innerHTML += `<li> Titúlo:${i.titulo} || Descrição: ${i.descricao} || Data: ${dataBR} ${data.getHours()}:${data.getMinutes()}.</li>`
                }
            }
            if ((dataSplitada[1] - hojeSplitado[1]) > 0) {
            }
        }
        if ((dataSplitada[2] - hojeSplitado[2]) < 0) {
        }
    }
}
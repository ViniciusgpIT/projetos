function calculaIdade() {
    let now = new Date()
    let dataNasc = new Date(document.getElementById("dataUsu").value)
    dataNasc = dataNasc.toISOString()

    let dataArr = dataNasc.split('-')

    let idadeAno = now.getFullYear() - dataArr[0]

    let idadeMes = (now.getMonth() + 1) - dataArr[1]


    let idadeDia = now.getDate() - dataArr[2]

    if (idadeDia < 0) {
        idadeMes--
        let ultimoDiaDoMesPassado = new Date(now.getFullYear(), now.getMonth(), 0).getDate()
        idadeDia += ultimoDiaDoMesPassado
    }
    if (idadeMes < 0) {
        idadeAno--
        idadeMes += 12
    }

    document.getElementById('result').innerHTML = `O usuário tem ${idadeAno} anos, ${idadeMes} meses e ${idadeDia} dia.`
    console.log(`O usuário tem ${idadeAno}anos, ${idadeMes} meses e ${idadeDia} dia.`)
}
function mostraData() {
    let now = new Date()
    //let mes = now.getMonth()
    // if (now.getMonth()==0) {
    //     mes = 'Janeiro'
    // }
    // if (now.getMonth()==1) {
    //     mes = 'Fevereiro'
    // }
    // if (now.getMonth()==2) {
    //     mes = 'Março'
    // }
    // if (now.getMonth()==3) {
    //     mes = 'Abril'
    // }
    // if (now.getMonth()==4) {
    //     mes = 'Maio'
    // }
    // if (now.getMonth()==5) {
    //     mes = 'Junho'
    // }
    // if (now.getMonth()==6) {
    //     mes = 'Julho'
    // }
    // if (now.getMonth()==7) {
    //     mes = 'Agosto'
    // }
    // if (now.getMonth()==8) {
    //     mes = 'Setembro'
    // }
    // if (now.getMonth()==9) {
    //     mes = 'Outubro'
    // }
    // if (now.getMonth()==10) {
    //     mes = 'Novembro'
    // }
    // if (now.getMonth()==11) {
    //     mes = 'Dezembro'
    // }
    let mes = now.toLocaleString('pt-BR', { month: 'long' })

    document.getElementById("data").innerHTML = `Hoje é ${now.getDate()} de ${mes} de ${now.getFullYear()}.`
}

// Crie uma aplicação onde o usuário digite uma data.
// Ao clicar em um botão, o programa deve informar se essa data está no passado,
// no presente ou no futuro em relação ao dia atual.
function tempoPData() {
    let data = new Date(document.getElementById('escolheData').value)
    if ((document.getElementById('escolheData').value) == '') {
        alert('Campo não preenchido!')
        return
    }
    let agora = new Date()
    data = data.toISOString()
    agora = agora.toISOString()

    agora = agora.split('-')
    data = data.split('-')



    if ((data[0] - agora[0]) < 0) {
        alert("Está data é do passado.")
    }
    if ((data[0] - agora[0]) > 0) {
        alert("Está data é do futuro.")
    }
    if ((data[0] - agora[0]) == 0) {
        if (data[1] - agora[1] < 0) {
            alert("Está data é do passado.")
        }
        if (data[1] - agora[1] > 0) {
            alert("Está data é do futuro.")
        }
        if (data[1] - agora[1] == 0) {
            (extraiDia(data, agora))
        }
    }
    let dataHora = data[2].split('T')
    let agoraHora = agora[2].split('T')
    dataHora = dataHora[1].split(":")
    agoraHora = agoraHora[1].split(":")
}
function extraiDia(a, b) {
    let diaData = a[2].match(/\d{1,2}/)
    let diaAgora = b[2].match(/\d{1,2}/)

    if ((diaData - diaAgora) > 0) {
        alert("Está data é do futuro.")
        return
    }
    if ((diaData - diaAgora) < 0) {
        alert("Está data é do passado.")
        return
    }
    if ((diaData - diaAgora) == 0) {
        alert("Está data é de hoje.")
        return
    }
}
// Crie um programa onde o usuário insira a data de um evento futuro.
// Ao clicar em um botão, o sistema deve exibir quantos dias, horas e minutos
// faltam para o evento acontecer.
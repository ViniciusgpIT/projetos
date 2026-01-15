//HTML DOM
//Document Object Model(Modelo de Objeto do Documento)

//Acesso de um elemento pelo ID
var textoLorem = document.getElementById('divOne')

//Altera todo o HTML interno do meu elemnteo por uma tag link
textoLorem.innerHTML = `<a href ="#">Link</a>`

//Aletrar a estilização do elemento
textoLorem.style.backgroundColor = 'red'
textoLorem.style.borderRadius = '5px'


function mostraValorCampo1() {
    console.log(document.getElementById('campoNota1').value)
}
function mostraValorCampo2() {
    console.log(document.getElementById('campoNota2').value)
} function media() {
    let nota1 = Number(document.getElementById('campoNota1').value)
    let nota2 = Number(document.getElementById('campoNota2').value)
    let media = ((nota1 + nota2) / 2)
    document.getElementById('resultadoMédia').innerText = `A média da somatória das notas é ${media}`
}

var contador = 1
function clicar() {
    if (contador < 10) {
        document.getElementById("contadorB").innerHTML = `${contador}`
        contador++
    } 
    else {
        document.getElementById("BotaoB").remove()
        document.getElementById("contadorB").innerHTML = `${contador} e foi finalizado.`
    }
}
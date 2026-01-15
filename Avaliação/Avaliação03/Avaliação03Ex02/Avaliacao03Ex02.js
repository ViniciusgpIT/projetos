var lojinha = []

function SalvaItem() {
    let item = {
        nome: document.getElementById('NomeItem').value,
        estoque: Math.floor(document.getElementById('EstoqueItem').value),
        codigo: document.getElementById('CodigoItem').value,
    }

    if (item.nome == '') {
        alert("O campo referente ao nome do produto não foi preenchido!")
        return "Tente Novamente"
    }
    if (item.estoque == '') {
        alert("O campo referente ao estoque não foi preenchido!")
        return "Tente Novamente"
    }
    if (item.codigo == '') {
        alert("O campo referente ao código não foi preenchido!")
        return "Tente Novamente"
    }
    if (item.codigo.length != 7) {
        alert("O código digitado não é válido!")
        return "Tente Novamente"
    }
    lojinha.push(item)
    document.getElementById('NomeItem').value = ''
    document.getElementById('EstoqueItem').value = ''
    document.getElementById('CodigoItem').value = ''
}

function MostraItens() {
    // let texto = ''
    // for (let i = 0; i < lojinha.length; i++) {
    //    texto += `O produto ${lojinha[i].nome} está listado, possui ${lojinha[i].estoque} em estoque e seu código é ${lojinha[i].codigo}.\n` 
    // }
    let texto = ''
    for (let i in lojinha) {
        texto += (`O produto ${lojinha[i].nome} está listado, possui ${lojinha[i].estoque} em estoque e seu código é ${lojinha[i].codigo}.\n`)
    }
    alert(texto)
    // for (let i = 0; i < lojinha.length; i++) {
    //     alert(`O produto ${lojinha[i].nome} está listado, possui ${lojinha[i].estoque} em estoque e seu código é ${lojinha[i].codigo}.`)
    // }
}
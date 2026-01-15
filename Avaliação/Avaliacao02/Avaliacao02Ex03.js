function pegaDados() {
    let investidor = {}
    investidor.nome = prompt("Informe seu nome:")
    investidor.idade = Number(prompt("Informe a sua idade:"))
    if (investidor.idade < 18) {
        alert("Investimentos não são permitidos para menores de idade")
        return
    }
    investidor.valor = Number(prompt("Informe o valor de quanto tem disponível para investir:").replace(",", "."))
    investidor.valor = investidor.valor.toFixed(2)
    investidor.tipoDeInvs = Number(prompt(`Selecione o tipo de investimento desejado conforme o exemplo a seguir:
        1 -> Poupança (Rendimento de 3% ao ano)
        2 -> Renda Fixa (Rendimento de 6% ao ano)
        3 -> Ações (Rendimento de 10% ao ano)`))

    switch (investidor.tipoDeInvs) {
        case 1:
            investidor.rendimentoEsperado = Number(investidor.valor) + Number(investidor.valor * 0.03)
            break;
        case 2:
            investidor.rendimentoEsperado = Number(investidor.valor) + Number(investidor.valor * 0.06)
            break;
        case 3:
            investidor.rendimentoEsperado = Number(investidor.valor) + Number(investidor.valor * 0.1)
            break;

        default:
            alert("Opção de investimento inválida, tente novamente")
            return pegaDados();
    }
    investidor.rendimentoEsperado = investidor.rendimentoEsperado.toFixed(2)
    alert(`Investidor ${investidor.nome} aplicou R$${investidor.valor} e terá o rendimento esperado de R$${investidor.rendimentoEsperado} em 1 ano.`)
    console.log(investidor)
}
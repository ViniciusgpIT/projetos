// Faça uma classe que seja uma conta bancária com as propriedades:
// - nome do titular
// - cpf do titular
// - saldo
// Construa dois métodos, para sacar e para depositar
// Deposito tem que receber o valor que sera depositado para adicionar ao saldo
// Saque tem que receber o valor do saque e conferir se tem saldo disponível

class Contas {
    constructor(obj) {
        this.nomeDoTitular = obj.nome
        this.cpfDoTitular = obj.cpf
        this.saldoDoTitular = obj.saldo
    }
    deposito() {
        this.saldoDoTitular += Number(Number(prompt("Informe o valor de depósito:").replace(",", ".").trim()).toFixed(2))
        return `O novo saldo de ${this.nomeDoTitular} é de R$${this.saldoDoTitular}.`
    }
    saque() {
        if (this.saldoDoTitular == 0) {
            alert("Saldo vazio, impossível proseguir com o saque!")
            return
        }
        else {
            let valorDeSaque = Number(Number(prompt("Informe o valor de saque:").replace(",", ".").trim()).toFixed(2))
            if (this.saldoDoTitular < valorDeSaque) {
                alert("Valor de saque superior ao valor de saldo, transação impossibilitada!")
                return
            }
            this.saldoDoTitular -= valorDeSaque
            return `O novo saldo de ${this.nomeDoTitular} é de R$${this.saldoDoTitular}.`
        }
    }
}

var objVini = {
    nome: 'Vinicius Padilha',
    cpf: 12345678910,
    saldo: 2000
}

// var contaVini = new Contas(objVini)

//-------------------------------------------------------------------------------------------------------------------//


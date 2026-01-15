class Carro {
    constructor(marca, placa) {
        this.marca = marca
        this.placa = placa
    }
}

class Funcionario {
    constructor(nome, id, tempo) {
        this.nome = nome
        this.id = id
        this.tempo = tempo
    }
    bonificacao() {
        if (this.tempo > 9) {
            console.log(`O funcionário ${this.nome} tem direito ao benefício.`)
            return true
        }
        else {
            console.log(`O funcionário ${this.nome} não tem direito ao benefício.`)
            return false
        }
    }
}


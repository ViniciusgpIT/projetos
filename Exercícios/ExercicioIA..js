function pegaObjeto() {
    let objeto = {}
    objeto.tipo = Number(prompt(`Selecione o objeto que deseja calcular entre:
        1 -> Círculo;
        2 -> Quadrado;
        3 -> Triângulo
        4 -> Retângulo`))
    switch (objeto.tipo) {
        case 1:
            objeto.tipo = "Círculo"
            objeto.medidaL = Number(prompt("Informe o Diâmetro do Círculo:").replace(",", "."))
            objeto.area = (Math.PI) * ((objeto.medidaL / 2) ** 2)
            objeto.perimetro = (2) * (Math.PI) * (objeto.medidaL / 2)
            return objeto
        case 2:
            objeto.tipo = "Quadrado"
            objeto.medidaL = Number(prompt("Informe a Largura do Quadrado:").replace(",", "."))
            objeto.area = objeto.medidaL ** 2
            objeto.perimetro = objeto.medidaL * 4
            return objeto
        case 3:
            objeto.tipo = "Triângulo"
            objeto.medidaB = Number(prompt("Informe o tamanho da Base do Triângulo:").replace(",", "."))
            objeto.medidaL1 = Number(prompt("Informe o tamanho do lado Esquerdo do Triângulo:").replace(",", "."))
            objeto.medidaL2 = Number(prompt("Informe o tamanho da lado Direito do Triângulo:").replace(",", "."))
            objeto.medidaH = Number(prompt("Informe a Altura do Triângulo:").replace(",", "."))
            objeto.area = Number((objeto.medidaB*objeto.medidaH)/2)
            objeto.perimetro = Number(objeto.medidaL1 + objeto.medidaL2 + objeto.medidaB)
            return objeto
        case 4:
            objeto.tipo = "Reângulo"
            objeto.medidaL = Number(prompt("Informe a Largura do objeto:").replace(",", "."))
            objeto.medidaH = Number(prompt("Informe a Altura do objeto:").replace(",", "."))
            objeto.area = objeto.medidaL * objeto.medidaH
            objeto.perimetro = (objeto.medidaL * 2) + (objeto.medidaH * 2)
            return objeto
        default:
            return "Opção inválida"
    }
}
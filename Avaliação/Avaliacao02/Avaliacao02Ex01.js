function entradaDoBrinquedo() {
    let idade = Number(prompt("Informe sua idade: "))
    if (isNaN(idade)) {
        alert("Informação inválida, insira apenas números")
        return entradaDoBrinquedo()
    }
    else if (idade<18) {
        alert("É necessário a apresentação de passe para menores de idade desacompanhados")
    }
    else if (idade>65) {
        alert("Acesso prioritáio para idosos.") 
        return
    }
    let passe = Number(prompt(`Informe se possuir algum passe especial listado abaixo:
        1 -> Acesso Rápido;
        2 -> PCD;
        3 -> Autorização para menores de idade desacompanhados.`))
    switch (passe) {
        case 1:
            alert('Visitante autorizado a entrar imediatamente.')
            break;
        case 2:
            alert("Acesso prioritário liberado para PCDs.")
            break;
        case 3:
            alert("Acesso autorizado para menor de idade mediante passe.")
            break;
    
        default:
            alert("Aguarde na fila regular.")
            break;
    }

}
function cadastroDePacientes() {
    let paciente = {}
    paciente.nome = prompt("Insira o nome do paciente:")
    paciente.idade = Number(prompt("Insira a idade do paciente:"))
    paciente.peso = Number(prompt("Insira o peso do paciente:").replace(",", "."))
    paciente.altura = Number(prompt("Insira a altura do paciente:").replace(",", "."))
    paciente.CpF = prompt("Insira o CPF do paciente(SÓMENTE NÚMEROS):").replaceAll(".", "").trim()
    if (paciente.CpF.length != 11 || isNaN(paciente.CpF)) {
        alert("CPF INVÀLIDO!!")
        return
    }
    if (paciente.idade >= 18) {
        paciente.cttDeEmergencia = {}
        paciente.cttDeEmergencia.nome = prompt("Insira o nome do contato de emergência:")
        paciente.cttDeEmergencia.celular = Number(prompt("Insira um celular de contato:"))
        paciente.cttDeEmergencia.parentesco = prompt("Informe o grau de parentesco com o paciente:")
    }
    else if (paciente.idade < 18) {
        paciente.cttDeEmergencia = {}
        paciente.cttDeEmergencia.nome = prompt("Insira o nome do responsável pelo paciente:")
        paciente.cttDeEmergencia.idade = Number(prompt("Informe a idade do responsável:"))
        paciente.cttDeEmergencia.celular = Number(prompt("Informe o celular de contato do responsável:"))
        paciente.cttDeEmergencia.CpF = Number(prompt("Insira o CPF do responsável(SÓMENTE NÚMEROS):").replaceAll(".", "").trim())
        if (paciente.cttDeEmergencia.CpF.length != 11 || isNaN(paciente.cttDeEmergencia.CpF)) {
            alert("CPF INVÀLIDO!!")
        }
    }

    console.log(paciente)
}

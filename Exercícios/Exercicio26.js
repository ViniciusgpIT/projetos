function buscaCEP() {
    document.getElementById("ruaCadrasto").value = ''
    document.getElementById("bairroCadastro").value = ''
    document.getElementById("cidadeCadastro").value = ''
    document.getElementById("estadoCadastro").value = ''
    let cepCadastro = document.getElementById("cepCadastro").value
    if (isNaN(cepCadastro) || cepCadastro.length != 8) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "CEP inválido",
        });
        return
    } else {
        let url = `https://viacep.com.br/ws/${cepCadastro}/json`
        fetch(url)
        .then((cepJson) => cepJson.json()).then((arrCEP) => {
                if (arrCEP.erro == "true") {
                    Swal.fire({
                        icon: "error",
                        title: "Oops...",
                        text: "CEP inválido",
                    });
                    return
                }
                document.getElementById("ruaCadrasto").value = arrCEP.logradouro
                document.getElementById("bairroCadastro").value = arrCEP.bairro
                document.getElementById("cidadeCadastro").value = arrCEP.localidade
                document.getElementById("estadoCadastro").value = arrCEP.estado
            })
    }
}
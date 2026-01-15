function listarPessoas() {
    document.getElementById("listaPessoas").innerHTML = ''

    let url = `http://localhost:3000/pessoas`
    fetch(url).then(resp => resp.json()).then(data => {
        for (let i of data) {
            let linhaLista = `
        <li class="list-group-item">ID: ${i.id} || Nome: ${i.nome} || E-mail: ${i.email} || Telefone: ${i.telefone} 
        <button type="button" class="btn btn-info" onclick="buscarCep('${i.cep}')">Buscar Endereço</button></li>
        `
            document.getElementById("listaPessoas").innerHTML += linhaLista
        }
    })
}
listarPessoas()

function buscarCep(cep) {
    document.getElementById("corpoDaTabela").innerHTML = ''

    let url = `https://viacep.com.br/ws/${cep}/json/`
    fetch(url).then(resp => resp.json()).then(data => {
        if (data.erro == 'true') {
            alert("CEP não encontrado ou inválido")
            return
        }

        document.getElementById("corpoDaTabela").innerHTML = `
        <tr>
            <td>${data.logradouro}</td>
            <td>${data.bairro}</td>
            <td>${data.localidade}</td>
            <td>${data.estado}</td>
        </tr>
        `
    })
}
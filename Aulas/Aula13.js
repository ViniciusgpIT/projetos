var usuario = {
    nome: "Nome",
    idade: 12,
    ativo: true
}
//Passa obj para JSON
var usuarioJson = JSON.stringify(usuario)

var usuarioSemJson = JSON.parse(usuarioJson)


function pegarUsuarios() {
    fetch("https://jsonplaceholder.typicode.com/users").then((resposta) => resposta.json()).then((arrUsuarios) => {
            document.getElementById('listaUsuarios').innerHTML = ''
            for (const i of arrUsuarios) {
                let itemLista =`
                <tr>
                <td>${i.id}</td>
                <td>${i.name}</td>
                <td>${i.username}</td>
                <td>${i.email}</td>
                <td>${i.phone}</td>
                <td>${i.address.street}, ${i.address.city}</td>
                </tr>`
                document.getElementById('listaUsuarios').innerHTML += itemLista}
            }
        )
    }
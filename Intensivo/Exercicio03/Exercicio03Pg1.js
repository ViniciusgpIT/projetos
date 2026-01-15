// Exercício 03
// Crie uma aplicação web para gerenciar as comandas de um restaurante

// Página Principal – Comandas
// A página principal deve listar todas as comandas registradas em uma tabela, mostrando:(y)
// ID, Mesa, Cliente, Status (Aberta ou Encerrada) e Valor Total. (y)
// Funcionalidades obrigatórias:
// Adicionar nova comanda (mesa e cliente obrigatórios).(y)
// Adicionar item à comanda (somente se estiver aberta).(y)
// Remover item da comanda (somente se estiver aberta). (y)
// Fechar a comanda, alterando o status para “Encerrada”.
// Adicionar um filtro por status(y)
// Regras e validações:
// Apenas comandas com status “Aberta” podem ter itens adicionados ou removidos.
// Cada item deve registrar:
// produtoId
// quantidade
// O valor total da comanda deve ser recalculado automaticamente ao alterar os itens.
// Impedir fechamento de comandas sem nenhum item.

function getComandas() {
    document.getElementById('corpoTabela').innerHTML = ''
    let filtro = document.getElementById('filtroStatus').value.trim()
    let urlComandas = `http://localhost:3000/comandas`
    let urlCardapio = `http://localhost:3000/cardapio`

    Promise.all([
        fetch(urlComandas).then(resp => resp.json()),
        fetch(urlCardapio).then(resp => resp.json())
    ]).then(([comandas, cardapio]) => {

        const itensMap = new Map()
        cardapio.forEach(item => {
            itensMap.set(item.id, { nome: item.nome, categoria: item.categoria, preco: item.preco })
        })

        for (const comanda of comandas) {
            if (filtro == comanda.status || filtro == '') {

                let valorPedido = 0
                for (let i of comanda.itens) {
                    let itemComanda = itensMap.get(i.produtoId)
                    valorPedido += Number(itemComanda.preco)
                }

                let linhaTabela = `
                <tr class="table-active">
                    <td>${comanda.id}</td>
                    <td>${comanda.mesa}</td>
                    <td>${comanda.cliente}</td>
                    <td>${comanda.status}</td>
                    <td>R$${valorPedido.toFixed(2)}</td>
                    <td class="btn-group" role="group" style="text-align: center;">
                    <button type="button" class="btn btn-info" onclick="mostrarCardapioComandaCriar('${comanda.id}')">Adicionar Item</button>
                    <button type="button" class="btn btn-info" onclick="mostrarCardapioComandaRemover('${comanda.id}')">Remover Item</button>
                    </td>
                </tr>
            `
                document.getElementById('corpoTabela').innerHTML += linhaTabela
            }
        }
    })
}
getComandas()

function criaComanda() {
    let mesaNum = document.getElementById('mesaNum').value
    let nomeCliente = document.getElementById('nomeCliente').value.trim()

    if (nomeCliente == '') {
        Swal.fire({
            title: 'Erro',
            text: 'Informe um nome!',
            icon: 'error'
        })
        return
    }
    let url = `http://localhost:3000/comandas`
    fetch(url).then(resp => resp.json()).then(data => {
        for (const j of data) {
            if (j.mesa == mesaNum) {
                Swal.fire({
                    title: 'Erro',
                    text: 'Esta Mesa Já está em uso!',
                    icon: 'error'
                })
                return
            }
        }
        let i = {
            mesa: mesaNum,
            cliente: nomeCliente,
            status: 'Aberta',
            itens: []
        }
        let config = {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(i)
        }
        fetch(url, config).then(resp => resp.json()).then(data => {
            Swal.fire({
                title: 'Sucesso',
                text: 'Comanda criada com sucesso!',
                icon: 'success'
            })
        })
    })
}


function formComanda() {
    document.getElementById('formCriaComanda').innerHTML = ''
    document.getElementById('formCriaComanda').innerHTML = `
    
        <div>
            <label for="nomeCliente">Nome Do Cliente:</label>
            <input type="text" id="nomeCliente" placeholder="Ex: Matheus Pinheiro">
        </div>
        <div>
            <label for="mesaNum">Número Da Mesa:</label>
            <select name="mesas" id="mesaNum">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
            </select>
        </div>
        <button type="button" onclick="criaComanda()">Criar Comanda</button>
    `
}

function mostrarCardapioComandaCriar(idComanda) {
    document.getElementById('cardapioLista').innerHTML = ''
    let url = `http://localhost:3000/comandas/${idComanda}`
    let url2 = `http://localhost:3000/cardapio/`
    Promise.all([
        fetch(url).then(resp => resp.json()),
        fetch(url2).then(resp => resp.json()),
    ]).then(([comanda, cardapio]) => {

        const itensMap = new Map()
        cardapio.forEach(item => {
            itensMap.set(item.id, { nome: item.nome, categoria: item.categoria, preco: item.preco })
        })
        for (let i of itensMap) {

            let linhaCardápio = `
            <li>${i[1].nome}  /  ${i[1].categoria}  /  R$${(i[1].preco)} 
            <button type="button" class="btn btn-info" onclick="adicionarItem('${comanda.id}','${i[0]}')">Adicionar Item</button> </li>            
            `
            document.getElementById('cardapioLista').innerHTML += linhaCardápio
        }

    })
}

function mostrarCardapioComandaRemover(idComanda) {
    document.getElementById('cardapioLista').innerHTML = ''
    let url = `http://localhost:3000/comandas/${idComanda}`
    let url2 = `http://localhost:3000/cardapio/`
    Promise.all([
        fetch(url).then(resp => resp.json()),
        fetch(url2).then(resp => resp.json()),
    ]).then(([comanda, cardapio]) => {

        const itensMap = new Map()
        cardapio.forEach(item => {
            itensMap.set(item.id, { nome: item.nome, categoria: item.categoria, preco: item.preco })
        })
        for (const i of comanda.itens) {
            let itemComanda = itensMap.get(i.produtoId)

            let linhaCardápio = `
                <li>${itemComanda.nome}  /  ${itemComanda.categoria}  /  R$${(itemComanda.preco)} 
                <button type="button" class="btn btn-info" onclick="RemoverItem('${comanda.id}','${i.produtoId}')">Remover Item</button> </li>            
                `
            document.getElementById('cardapioLista').innerHTML += linhaCardápio
        }
    })
}




function adicionarItem(IdComanda, IdItem) {

    let url = `http://localhost:3000/cardapio/${IdItem}`
    let url2 = `http://localhost:3000/comandas/${IdComanda}`

    Promise.all([
        fetch(url).then(resp => resp.json()),
        fetch(url2).then(resp => resp.json())
    ]).then(([item, comanda]) => {

        comanda.itens.push({ produtoId: item.id, quantidade: 1 })

        let config = {
            method: 'PUT',
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(comanda)
        }
        fetch(url2, config).then(resp => resp.json()).then(data => {
            getComandas()
        })
    })

}

function RemoverItem(IdComanda, IdItem) {

    let url = `http://localhost:3000/comandas/${IdComanda}`

    fetch(url)
        .then(resp => resp.json())
        .then(comanda => {

            const item = comanda.itens.find(item => item.produtoId === IdItem);

            if (item) {
                if (item.quantidade > 1) {
                    // Diminui a quantidade
                    item.quantidade -= 1;
                } else {
                    // Remove o item se a quantidade for 1
                    const itemIndex = comanda.itens.findIndex(i => i.produtoId === IdItem);
                    comanda.itens.splice(itemIndex, 1);
                }

                let config = {
                    method: 'PUT',
                    headers: {
                        "Content-type": "application/json"
                    },
                    body: JSON.stringify(comanda)
                }

                fetch(url, config)
                    .then(resp => resp.json())
                    .then(data => {
                        getComandas()
                    })
            } else {
                console.log('Item não encontrado na comanda');
            }
        })
        .catch(error => {
            console.error('Erro ao diminuir quantidade do item:', error);
        });
}
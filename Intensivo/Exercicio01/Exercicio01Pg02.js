// Página de Formulário – Criar/Editar Produto
// Deve permitir adicionar ou editar produtos do endpoint /produtos.
// Campos obrigatórios:
// Nome
// Categoria (selecionada de uma lista carregada do endpoint /categorias)
// Preço
// Tamanho
// Quantidade em estoque
// Incluir validações:
// Nenhum campo pode ficar vazio
// Preço e quantidade devem ser valores numéricos positivos
// O nome deve ter pelo menos 3 caracteres
// A categoria deve ser selecionada obrigatoriamente
// Se estiver editando um produto, os campos devem ser preenchidos automaticamente com os dados do item selecionado.
// Ao salvar, redirecionar de volta para a página principal.

function getForm() {
    if (localStorage.length == 0) {
        document.getElementById('formCriaOuEdita').style.visibility = 'visible'
        document.getElementById('tituloForm').innerText = 'Criação de Produto'

        let url = `http://localhost:3000/categorias/`
        fetch(url).then(resp => resp.json()).then(categorias => {
            for (const i of categorias) {
                document.getElementById('campoCategoriaProduto').innerHTML += `
                <option value='${i.id}'>${i.nome}</option>
                `
            }
        })
        document.getElementById('formCriaOuEdita').insertAdjacentHTML('beforeend', `
                    <button type="button" class="btn btn-info" onclick="criaProd()">Criar Produto</button>
                `)
    }
    else if (localStorage.length == 1) {
        document.getElementById('formCriaOuEdita').style.visibility = 'visible'
        document.getElementById('tituloForm').innerText = 'Edição de Produto'

        let url = `http://localhost:3000/categorias/`
        fetch(url).then(resp => resp.json()).then(categorias => {
            let url2 = `http://localhost:3000/produtos/${localStorage.getItem("id")}`
            fetch(url2).then(resutl => resutl.json()).then(prod => {
                for (const i of categorias) {
                    document.getElementById('campoCategoriaProduto').innerHTML += `
                <option value='${i.id}'>${i.nome}</option>
                `
                }
                document.getElementById('campoNomeProduto').value = prod.nome
                document.getElementById('campoPrecoProduto').value = prod.preco
                document.getElementById('campoTamanhoProduto').value = prod.tamanho
                document.getElementById('campoQntProduto').value = prod.estoque
                document.getElementById('formCriaOuEdita').insertAdjacentHTML('beforeend', `
                    <button class="btn btn-info" type="button" onclick="editaProd()">Editar Produto</button>
                `)
            })
        })
    }
}
getForm()
function criaProd() {

    let i = {
        nome: document.getElementById('campoNomeProduto').value.trim(),
        categoriaId: document.getElementById('campoCategoriaProduto').value.trim(),
        preco: Number(document.getElementById('campoPrecoProduto').value).toFixed(1),
        tamanho: document.getElementById('campoTamanhoProduto').value.trim().toUpperCase(),
        estoque: Number(document.getElementById('campoQntProduto').value),
    }
    let erroForm = false
    document.querySelectorAll('input[type="number"]').forEach(input => {
        if (input.value <= 0 || document.getElementById('campoCategoriaProduto').value == 100) {
            erroForm = true
        }
    })
    document.querySelectorAll('input[type="text"]').forEach(input => {
        if (input.value == '') {
            erroForm = true
        }
    })
    if (erroForm == false) {
        let url = `http://localhost:3000/produtos`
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
                text: 'Produto adicionado com sucesso!',
                icon: 'success'
            }).then(
                window.location = './Exercicio01Pg01.html')
        })
    }
    else {
        Swal.fire({
            title: 'Erro',
            text: 'Dados preencidos de forma incorreta!',
            icon: 'error'
        }).then(
            window.location = './Exercicio01Pg01.html')
    }
}

function editaProd() {
    let i = {
        nome: document.getElementById('campoNomeProduto').value.trim(),
        categoriaId: document.getElementById('campoCategoriaProduto').value.trim(),
        preco: Number(document.getElementById('campoPrecoProduto').value).toFixed(1),
        tamanho: document.getElementById('campoTamanhoProduto').value.trim().toUpperCase(),
        estoque: Number(document.getElementById('campoQntProduto').value),
    }
    document.querySelectorAll('input[type="number"]').forEach(input => {
        if (input.value <= 0) {
            Swal.fire({
                title: 'Erro',
                text: 'Dados preencidos de forma incorreta!',
                icon: 'error'
            })
            erroForm = true
        }
    })
    document.querySelectorAll('input[type="text"]').forEach(input => {
        if (input.value == '') {
            Swal.fire({
                title: 'Erro',
                text: 'Dados preencidos de forma incorreta!',
                icon: 'error'
            })
            erroForm = true
        }
    })
    let url = `http://localhost:3000/produtos/${localStorage.getItem("id")}`
    let config = {
        method: 'PUT',
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(i)
    }
    fetch(url, config).then(resp => resp.json()).then(data => {
    })
    window.location = './Exercicio01Pg01.html'
}
function getProdutos() {
    document.getElementById('corpoTabela').innerHTML = ''
    let url = `http://localhost:3000/produtos`
    fetch(url).then(resp => resp.json()).then(data => {

        for (const i of data) {
            let linha = `
                <tr>
                    <td>${i.id}</td>
                    <td>${i.nome}</td>
                    <td>${i.preco}</td>
                    <td>${i.categoria}</td>
                    <td>${i.estoque}</td>
                    <td><button type="button" onclick="mostrarFormularioDeEdicao('${i.id}')">Editar Produto</button></td>
                    <td><button type="button" onclick="deletaProdutos('${i.id}')">Deletar Produto</button></td>
                </tr>
                    `
            document.getElementById('corpoTabela').innerHTML += linha
        }
    })
}
getProdutos()

function deletaProdutos(idProduto) {
    Swal.fire({
        title: "Deseja deletar este produto?",
        text: "Não será possível restaurar este item posteriormente",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Deletar",
        cancelButtonText: "Não deletar",
    }).then((result) => {
        if (result.isConfirmed) {
            let url = `http://localhost:3000/produtos/${idProduto}`
            fetch(url, {
                method: `DELETE`
            }).then(resp => resp.json()).then(data => {
                getProdutos()
                console.log(data)
            })
            Swal.fire({
                position: "top",
                title: "Item Deletado!",
                text: "O item selecionado foi deletado com sucesso!",
                icon: "success"
            });
            return
        } else {
            Swal.fire({
                position: "top",
                title: "Item Não Deletado!",
                text: "O item selecionado não foi deletado!",
                icon: "error"
            });
        }
    });
}

function criaProdutos() {
    let i = {
        nome: document.getElementById('campoNome').value.trim(),
        preco: Number(document.getElementById('campoPreco').value.replace(",", ".")),
        categoria: document.getElementById('campoCategoria').value.trim(),
        estoque: Number(document.getElementById('campoEstoque').value)
    }
    {
        if (i.nome == '') {
            Swal.fire("Campo Nome não preenchido!");
            return
        }
        if (isNaN(i.preco) || i.preco <= 0) {
            Swal.fire("Campo Preço preenchido de forma indevida!");
            return
        }
        if (i.categoria == '') {
            Swal.fire("Campo Categoria não preenchido!");
            return
        }
        if (isNaN(i.estoque) || i.estoque <= 0) {
            Swal.fire("Campo Estoque preenchido de forma indevida!");
            return
        }
    }
    console.log(i)
    let url = `http://localhost:3000/produtos/`
    fetch(url, {
        method: `POST`,
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(i)
    }).then(resp => resp.json()).then(data => {
        console.log(data)
        getProdutos()
    })
}

function editaProduto(idEditProd) {
    let i = {
        nome: document.getElementById("campoEditNome").value.trim(),
        preco: Number(document.getElementById("campoEditPreco").value),
        categoria: document.getElementById("campoEditCategoria").value.trim(),
        estoque: Number(document.getElementById("campoEditEstoque").value),
    }

    let url = `http://localhost:3000/produtos/${idEditProd}`
    let config = {
        method: 'PUT',
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(i)
    }
    fetch(url, config).then(resp => resp.json()).then(data => {
        //console.log(data)
        getProdutos()
        document.getElementById("formularioEdicao").style = "none"
        idEditProd = undefined
    })
}
var idEditProd = ''
function mostrarFormularioDeEdicao(idProduto) {
    idEditProd = idProduto
    let url = `http://localhost:3000/produtos/${idProduto}`
    fetch(url).then(resp => resp.json()).then(prod => {
        document.getElementById("campoEditNome").value = prod.nome
        document.getElementById("campoEditPreco").value = prod.preco 
        document.getElementById("campoEditCategoria").value = prod.categoria
        document.getElementById("campoEditEstoque").value = prod.estoque
        document.getElementById("formularioEdicao").style = "block"
    })
}
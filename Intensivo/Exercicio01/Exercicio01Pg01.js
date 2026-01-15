// Exercício 01
// Faça um sistema de cadastro de produtos de uma loja de roupas. Utilize bootstrap e estilizações nas páginas do sistema.

// Página Principal – Produtos
// Exibir uma tabela com todos os produtos cadastrados, mostrando:
// ID, Nome, Categoria, Preço, Tamanho, Estoque e ações (Editar e Excluir).
// Incluir um botão “Novo Produto”, que leva para a página de formulário.
// Adicionar um botão “Gerenciar Categorias” que leva a uma página separada para CRUD de categorias.
// Implementar um filtro de produtos por categoria
// Mostrar o valor total em estoque, somando (preço × quantidade) de todos os produtos visíveis na tabela.

function getProds() {
    document.getElementById("corpoTabelaProds").innerHTML = ''

    let url2 = `http://localhost:3000/categorias/`
    fetch(url2).then(resp2 => resp2.json()).then(data2 => {
        // Criar um mapa para busca rápida das categorias
        const categoriasMap = new Map()
        data2.forEach(categoria => {
            categoriasMap.set(categoria.id, categoria.nome)
            console.log(categoriasMap)
        })

        let url = `http://localhost:3000/produtos`
        fetch(url).then(resp => resp.json()).then(data => {
            for (const i of data) {
                // Buscar o nome da categoria usando o ID
                const nomeCategoria = categoriasMap.get(i.categoriaId)

                let linhaTabelaProd =
                    `<tr>
                        <td colspan="2">${i.id}</td>
                        <td colspan="2">${i.nome}</td>
                        <td colspan="2">${nomeCategoria}</td>
                        <td colspan="2">${i.preco}</td>
                        <td colspan="2">${(i.tamanho)}</td>
                        <td colspan="2">${i.estoque}</td>
                        <td>
                            <button class="btn btn-info" type="button" onclick="window.location = './Exercicio01Pg02.html';localStorage.setItem('id','${i.id}')">Editar</button>
                            <button class="btn btn-info" type="button" onclick="DeletProdutos('${i.id}');">Deletar</button>
                        </td>
                    </tr>`

                document.getElementById("corpoTabelaProds").innerHTML += linhaTabelaProd
            }
        })
    })
}
getProds()

function DeletProdutos(idProduto) {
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
                getProds()
                console.log(data)
            })
            Swal.fire({
                position: "top",
                title: "Produto Deletado!",
                text: "O Produto selecionado foi deletado com sucesso!",
                icon: "success"
            });
            return
        } else {
            Swal.fire({
                position: "top",
                title: "Produto Não Deletado!",
                text: "O Produto selecionado não foi deletado!",
                icon: "error"
            });
            getProds()
        }
    });
}
// Array global para armazenar todos os itens da lojinha
var lojinha = []

// Função para salvar um novo item no array lojinha
function SalvaItem() {
    // Cria um objeto item com os dados dos campos do formulário
    let item = {
        nome: document.getElementById('NomeItem').value, // Pega o valor do campo nome
        estoque: Math.floor(document.getElementById('EstoqueItem').value), // Pega o estoque e converte para número inteiro
        codigo: document.getElementById('CodigoItem').value, // Pega o valor do campo código
    }

    // Validação: verifica se o campo nome está vazio
    if (item.nome == '') {
        alert("O campo referente ao nome do produto não foi preenchido!")
        return "Tente Novamente" // Retorna early se a validação falhar
    }
    // Validação: verifica se o campo estoque está vazio
    if (item.estoque == '') {
        alert("O campo referente ao estoque não foi preenchido!")
        return "Tente Novamente"
    }
    // Validação: verifica se o campo código está vazio
    if (item.codigo == '') {
        alert("O campo referente ao código não foi preenchido!")
        return "Tente Novamente"
    }
    // Validação: verifica se o código tem exatamente 7 caracteres
    if (item.codigo.length != 7) {
        alert("O código digitado não é válido!")
        return "Tente Novamente"
    }
    
    // Se todas as validações passarem, adiciona o item ao array lojinha
    lojinha.push(item)
    
    // Limpa os campos do formulário após salvar
    document.getElementById('NomeItem').value = '' // Limpa campo nome
    document.getElementById('EstoqueItem').value = 0 // Limpa campo estoque
    document.getElementById('CodigoItem').value = 0 // Limpa campo código
}

// Função para exibir todos os itens cadastrados
function MostraItens() {
    let texto = '' // Variável para acumular o texto de todos os itens
    
    // Loop através de todos os itens do array lojinha
    for (let i = 0; i < lojinha.length; i++) {
        // Concatena as informações do item atual ao texto
        texto += `O produto ${lojinha[i].nome} está listado, possui ${lojinha[i].estoque} em estoque e seu código é ${lojinha[i].codigo}.\n` 
    }
    
    // Exibe todos os itens em um único alerta
    alert(texto)
    
    // Código comentado: versão alternativa que exibe um alerta para cada item individualmente
    // for (let i = 0; i < lojinha.length; i++) {
    //     alert(`O produto ${lojinha[i].nome} está listado, possui ${lojinha[i].estoque} em estoque e seu código é ${lojinha[i].codigo}.`)
    // }
}
// Variáveis globais
var cliente = null;
var projetos = [];
var colaboradores = [];

// Inicialização da página
document.addEventListener('DOMContentLoaded', function () {
    let clienteId = localStorage.getItem('clienteIdDetalhes');
    if (!clienteId) {
        Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: 'Cliente não especificado.'
        }).then(() => {
            window.location.href = './crudClientes.html';
        });
        return;
    }

    carregarDados(clienteId);
});

// Carrega todos os dados necessários
function carregarDados(clienteId) {
    Promise.all([
        fetch(`http://localhost:3000/clientes/${clienteId}`).then(resp => resp.json()),
        fetch('http://localhost:3000/projetos').then(resp => resp.json()),
        fetch('http://localhost:3000/colaboradores').then(resp => resp.json())
    ]).then(([clienteData, projetosData, colaboradoresData]) => {
        cliente = clienteData;
        projetos = projetosData;
        colaboradores = colaboradoresData;

        exibirInformacoesCliente();
        exibirProjetosCliente();
    }).catch(error => {
        console.error('Erro ao carregar dados:', error);
        Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: 'Erro ao carregar dados do servidor.'
        });
    });
}

// Exibe as informações do cliente
function exibirInformacoesCliente() {
    document.getElementById('infoNomeCliente').textContent = cliente.cliente;

    let gerenteComercial = colaboradores.find(c => c.id === cliente.comercialId);
    document.getElementById('infoGerenteComercial').textContent =
        gerenteComercial ? gerenteComercial.nomeCompleto : 'N/A';

    let dataEntrada = new Date(cliente.dataEntrada).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
    document.getElementById('infoDataEntrada').textContent = dataEntrada;

    let status = cliente.ativo ?
        '<span class="badge badge-ativo">Ativo</span>' :
        '<span class="badge badge-inativo">Inativo</span>';
    document.getElementById('infoStatus').innerHTML = status;
}

// Exibe os projetos do cliente
function exibirProjetosCliente() {
    let corpoTabela = document.getElementById('corpoTabelaProjetos');
    corpoTabela.innerHTML = '';

    // Filtra projetos pelo clienteId
    let projetosDoCliente = projetos.filter(projeto => projeto.clienteId === cliente.id);

    if (projetosDoCliente.length === 0) {
        let linha = `
            <tr>
                <td colspan="5" class="text-center py-4">
                    <i class="fas fa-inbox fa-2x text-muted mb-2"></i>
                    <p class="text-muted">Nenhum projeto encontrado para este cliente.</p>
                </td>
            </tr>
        `;
        corpoTabela.innerHTML = linha;
        document.getElementById('contadorProjetos').textContent = '0 projetos';
        return;
    }

    projetosDoCliente.forEach(projeto => {
        let gestor = colaboradores.find(c => c.id === projeto.gestorId);
        let dataInicio = new Date(projeto.dataInicio).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
        let dataFim = projeto.dataFim ?
            new Date(projeto.dataFim).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : 'Não definida';
        let orcamentoFormatado = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(projeto.orcamento);

        let linha = `
            <tr>
                <td class="align-middle">${projeto.projeto}</td>
                <td class="align-middle">${gestor ? gestor.nomeCompleto : 'N/A'}</td>
                <td class="align-middle">${dataInicio}</td>
                <td class="align-middle">${dataFim}</td>
                <td class="align-middle">${orcamentoFormatado}</td>
            </tr>
        `;
        corpoTabela.innerHTML += linha;
    });

    document.getElementById('contadorProjetos').textContent = `${projetosDoCliente.length} projeto(s)`;
}
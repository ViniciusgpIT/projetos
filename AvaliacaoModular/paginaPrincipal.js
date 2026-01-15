// Variáveis globais
var projetos = [];
var colaboradores = [];
var clientes = [];
var projetosFiltrados = [];

// Inicialização da página
document.addEventListener('DOMContentLoaded', function () {
    carregarDados();
});

// Carrega todos os dados necessários
function carregarDados() {
    Promise.all([
        fetch('http://localhost:3000/projetos').then(resp => resp.json()),
        fetch('http://localhost:3000/colaboradores').then(resp => resp.json()),
        fetch('http://localhost:3000/clientes').then(resp => resp.json())
    ]).then(([projetosData, colaboradoresData, clientesData]) => {
        projetos = projetosData;
        colaboradores = colaboradoresData;
        clientes = clientesData;

        projetosFiltrados = [...projetos];

        carregarTabela();
        carregarFiltroClientes();
    }).catch(error => {
        console.error('Erro ao carregar dados:', error);
        Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: 'Erro ao carregar dados do servidor.'
        });
    });
}

// Carrega a tabela de projetos
function carregarTabela() {
    let corpoTabela = document.getElementById('corpoDaTabela');
    corpoTabela.innerHTML = '';

    if (projetosFiltrados.length === 0) {
        let linha = `
            <tr>
                <td colspan="7" class="text-center py-4">
                    <i class="fas fa-inbox fa-2x text-muted mb-2"></i>
                    <p class="text-muted">Nenhum projeto encontrado.</p>
                </td>
            </tr>
        `;
        corpoTabela.innerHTML = linha;
        document.getElementById('contadorProjetos').textContent = '0 projetos';
        return;
    }

    projetosFiltrados.forEach(projeto => {
        let cliente = clientes.find(c => c.id === projeto.clienteId);
        let gestor = colaboradores.find(c => c.id === projeto.gestorId);

        let dataInicio = new Date(projeto.dataInicio).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
        let dataFim = projeto.dataFim ?
            new Date(projeto.dataFim).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) :
            'Não definida';
        let orcamentoFormatado = formatarMoeda(projeto.orcamento);

        let linha = `
            <tr>
                <td class="align-middle">${projeto.projeto}</td>
                <td class="align-middle">${cliente ? cliente.cliente : 'N/A'}</td>
                <td class="align-middle">${gestor ? gestor.nomeCompleto : 'N/A'}</td>
                <td class="align-middle">${dataInicio}</td>
                <td class="align-middle">${dataFim}</td>
                <td class="align-middle orcamento">${orcamentoFormatado}</td>
                <td class="text-center align-middle">
                    <button type="button" class="btn btn-warning btn-sm btn-action" onclick="editarProjeto('${projeto.id}')">
                        <i class="fas fa-edit mr-1"></i> Editar
                    </button>
                    <button type="button" class="btn btn-danger btn-sm btn-action" onclick="excluirProjeto('${projeto.id}')">
                        <i class="fas fa-trash mr-1"></i> Excluir
                    </button>
                </td>
            </tr>
        `;
        corpoTabela.innerHTML += linha;
    });

    document.getElementById('contadorProjetos').textContent = `${projetosFiltrados.length} projeto(s)`;
}

// Carrega o filtro de clientes
function carregarFiltroClientes() {
    let filtroCliente = document.getElementById('filtroCliente');
    filtroCliente.innerHTML = '<option value="">Todos os clientes</option>';

    // Filtra apenas clientes ativos para o filtro
    let clientesAtivos = clientes.filter(cliente => cliente.ativo);

    clientesAtivos.forEach(cliente => {
        let option = document.createElement('option');
        option.value = cliente.id;
        option.textContent = cliente.cliente;
        filtroCliente.appendChild(option);
    });
}

// Formata valor para moeda brasileira
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

// Filtra projetos por cliente
function filtrarProjetos() {
    let filtroClienteId = document.getElementById('filtroCliente').value;

    if (!filtroClienteId) {
        projetosFiltrados = [...projetos];
    } else {
        projetosFiltrados = projetos.filter(projeto => projeto.clienteId === filtroClienteId);
    }

    carregarTabela();
}

// Abre formulário para criar novo projeto
function abrirFormularioNovoProjeto() {
    // Limpa qualquer ID de projeto em edição
    localStorage.removeItem('projetoIdEdicao');
    window.location.href = './formularioProj.html';
}

// Abre formulário para editar projeto
function editarProjeto(id) {
    localStorage.setItem('projetoIdEdicao', id);
    window.location.href = './formularioProj.html';
}

// Exclui projeto
function excluirProjeto(id) {
    let projeto = projetos.find(p => p.id === id);
    if (!projeto) return;

    Swal.fire({
        title: 'Tem certeza?',
        text: `Deseja excluir o projeto "${projeto.projeto}"?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sim, excluir!',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            fetch(`http://localhost:3000/projetos/${id}`, {
                method: 'DELETE'
            })
                .then(resp => {
                    if (resp.ok) {
                        Swal.fire({
                            icon: 'success',
                            title: 'Excluído!',
                            text: 'Projeto excluído com sucesso!'
                        }).then(() => {
                            carregarDados();
                        });
                    } else {
                        throw new Error('Erro ao excluir');
                    }
                })
                .catch(error => {
                    console.error('Erro ao excluir projeto:', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Erro',
                        text: 'Erro ao excluir projeto.'
                    });
                });
        }
    });
}
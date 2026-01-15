// Variáveis globais
var clientes = [];
var colaboradores = [];
var clientesFiltrados = [];

// Inicialização da página
document.addEventListener('DOMContentLoaded', function () {
    carregarDados();

    // Configura a data máxima como hoje para data de entrada
    let dataEntradaInput = document.getElementById('dataEntrada');
    let hoje = new Date().toISOString().split('T')[0];
    dataEntradaInput.max = hoje;
});

// Carrega todos os dados necessários
function carregarDados() {
    Promise.all([
        fetch('http://localhost:3000/clientes').then(resp => resp.json()),
        fetch('http://localhost:3000/colaboradores').then(resp => resp.json())
    ]).then(([clientesData, colaboradoresData]) => {
        clientes = clientesData;
        colaboradores = colaboradoresData;

        // Filtra TODOS os clientes por padrão
        clientesFiltrados = [...clientes];

        carregarTabela();
        carregarSelectGerentesComerciais();

        // Marca o radio button "Todos" como selecionado
        document.getElementById('filtroTodos').checked = true;
    }).catch(error => {
        console.error('Erro ao carregar dados:', error);
        Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: 'Erro ao carregar dados do servidor.'
        });
    });
}

// Carrega a tabela de clientes
function carregarTabela() {
    let corpoTabela = document.getElementById('corpoDaTabela');
    corpoTabela.innerHTML = '';

    if (clientesFiltrados.length === 0) {
        let linha = `
            <tr>
                <td colspan="5" class="text-center py-4">
                    <i class="fas fa-inbox fa-2x text-muted mb-2"></i>
                    <p class="text-muted">Nenhum cliente encontrado.</p>
                </td>
            </tr>
        `;
        corpoTabela.innerHTML = linha;
        document.getElementById('contadorClientes').textContent = '0 clientes';
        return;
    }

    clientesFiltrados.forEach(cliente => {
        let gerenteComercial = colaboradores.find(c => c.id === cliente.comercialId);
        let dataEntrada = new Date(cliente.dataEntrada).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
        let statusBadge = cliente.ativo ?
            '<span class="badge badge-ativo">Ativo</span>' :
            '<span class="badge badge-inativo">Inativo</span>';

        let linha = `
            <tr>
                <td class="align-middle">${cliente.cliente}</td>
                <td class="align-middle">${gerenteComercial ? gerenteComercial.nomeCompleto : 'N/A'}</td>
                <td class="align-middle">${dataEntrada}</td>
                <td class="align-middle">${statusBadge}</td>
                <td class="text-center align-middle">
                    <button type="button" class="btn btn-info btn-sm btn-action" onclick="verDetalhes('${cliente.id}')">
                        <i class="fas fa-eye mr-1"></i> Detalhes
                    </button>
                    <button type="button" class="btn btn-warning btn-sm btn-action" onclick="editarCliente('${cliente.id}')">
                        <i class="fas fa-edit mr-1"></i> Editar
                    </button>
                    ${cliente.ativo ?
                `<button type="button" class="btn btn-danger btn-sm btn-action" onclick="desativarCliente('${cliente.id}')">
                            <i class="fas fa-ban mr-1"></i> Desativar
                        </button>` :
                `<button type="button" class="btn btn-success btn-sm btn-action" onclick="ativarCliente('${cliente.id}')">
                            <i class="fas fa-check mr-1"></i> Ativar
                        </button>`
            }
                </td>
            </tr>
        `;
        corpoTabela.innerHTML += linha;
    });

    document.getElementById('contadorClientes').textContent = `${clientesFiltrados.length} cliente(s)`;
}

// Carrega o select de gerentes comerciais - REVERTIDO
function carregarSelectGerentesComerciais() {
    let selectGerente = document.getElementById('gerenteComercial');
    selectGerente.innerHTML = '<option value="">Selecione um gerente comercial</option>';

    // REVERSÃO: Filtra apenas colaboradores do tipo "Comercial" (como estava originalmente)
    let comerciais = colaboradores.filter(colab => colab.cargo === 'Comercial');

    comerciais.forEach(comercial => {
        let option = document.createElement('option');
        option.value = comercial.id;
        option.textContent = comercial.nomeCompleto;
        selectGerente.appendChild(option);
    });
}

// Filtra clientes por status
function filtrarClientes() {
    let filtro = document.querySelector('input[name="filtroAtivo"]:checked').value;

    switch (filtro) {
        case 'ativos':
            clientesFiltrados = clientes.filter(cliente => cliente.ativo);
            break;
        case 'inativos':
            clientesFiltrados = clientes.filter(cliente => !cliente.ativo);
            break;
        case 'todos':
            clientesFiltrados = [...clientes];
            break;
    }

    carregarTabela();
}

// Abre modal para adicionar cliente
function abrirModalAdicionar() {
    document.getElementById('modalClienteLabel').textContent = 'Adicionar Cliente';
    document.getElementById('formCliente').reset();
    document.getElementById('clienteId').value = '';
    document.getElementById('ativo').checked = true;

    // Remove classes de validação
    let form = document.getElementById('formCliente');
    let inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
    });

    $('#modalCliente').modal('show');
}

// Abre modal para editar cliente
function editarCliente(id) {
    let cliente = clientes.find(c => c.id === id);
    if (!cliente) return;

    document.getElementById('modalClienteLabel').textContent = 'Editar Cliente';
    document.getElementById('clienteId').value = cliente.id;
    document.getElementById('nomeCliente').value = cliente.cliente;
    document.getElementById('gerenteComercial').value = cliente.comercialId;
    document.getElementById('dataEntrada').value = cliente.dataEntrada.split('T')[0];
    document.getElementById('ativo').checked = cliente.ativo;

    // Remove classes de validação
    let form = document.getElementById('formCliente');
    let inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
    });

    $('#modalCliente').modal('show');
}

// Validações do formulário
function validarFormulario() {
    let nomeCliente = document.getElementById('nomeCliente').value.trim();
    let gerenteComercialId = document.getElementById('gerenteComercial').value;
    let dataEntrada = document.getElementById('dataEntrada').value;

    let isValid = true;

    // Valida nome do cliente
    if (!nomeCliente) {
        document.getElementById('nomeCliente').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('nomeCliente').classList.remove('is-invalid');
    }

    // Valida gerente comercial
    if (!gerenteComercialId) {
        document.getElementById('gerenteComercial').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('gerenteComercial').classList.remove('is-invalid');
    }

    // Valida data de entrada (não pode ser futura)
    if (!dataEntrada) {
        document.getElementById('dataEntrada').classList.add('is-invalid');
        isValid = false;
    } else {
        let hoje = new Date().toISOString().split('T')[0];
        if (dataEntrada > hoje) {
            document.getElementById('dataEntrada').classList.add('is-invalid');
            isValid = false;
        } else {
            document.getElementById('dataEntrada').classList.remove('is-invalid');
        }
    }

    return isValid;
}

// Salva cliente (cria ou atualiza)
function salvarCliente() {
    // Validações
    if (!validarFormulario()) {
        Swal.fire({
            icon: 'warning',
            title: 'Campos inválidos',
            text: 'Por favor, corrija os campos destacados.'
        });
        return;
    }

    // Obtém os valores do formulário
    let nomeCliente = document.getElementById('nomeCliente').value.trim();
    let gerenteComercialId = document.getElementById('gerenteComercial').value;
    let dataEntrada = document.getElementById('dataEntrada').value;
    let ativo = document.getElementById('ativo').checked;
    let id = document.getElementById('clienteId').value;

    // Prepara dados do cliente
    let clienteData = {
        cliente: nomeCliente,
        comercialId: gerenteComercialId,
        dataEntrada: new Date(dataEntrada).toISOString(),
        ativo: ativo
    };

    // Se é edição
    if (id) {
        clienteData.id = id;
        fetch(`http://localhost:3000/clientes/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(clienteData)
        })
            .then(resp => resp.json())
            .then(data => {
                $('#modalCliente').modal('hide');
                Swal.fire({
                    icon: 'success',
                    title: 'Sucesso!',
                    text: 'Cliente atualizado com sucesso!'
                }).then(() => {
                    carregarDados();
                });
            })
            .catch(error => {
                console.error('Erro ao atualizar cliente:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: 'Erro ao atualizar cliente.'
                });
            });
    } else {
        // Se é criação
        clienteData.id = 'c' + Math.random().toString(36).substr(2, 9);

        fetch('http://localhost:3000/clientes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(clienteData)
        })
            .then(resp => resp.json())
            .then(data => {
                $('#modalCliente').modal('hide');
                Swal.fire({
                    icon: 'success',
                    title: 'Sucesso!',
                    text: 'Cliente criado com sucesso!'
                }).then(() => {
                    carregarDados();
                });
            })
            .catch(error => {
                console.error('Erro ao criar cliente:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: 'Erro ao criar cliente.'
                });
            });
    }
}

// Desativar cliente
function desativarCliente(id) {
    let cliente = clientes.find(c => c.id === id);
    if (!cliente) return;

    Swal.fire({
        title: 'Desativar Cliente',
        text: `Tem certeza que deseja desativar o cliente "${cliente.cliente}"?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sim, desativar!',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            let clienteData = {
                ...cliente,
                ativo: false
            };

            fetch(`http://localhost:3000/clientes/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(clienteData)
            })
                .then(resp => resp.json())
                .then(data => {
                    Swal.fire({
                        icon: 'success',
                        title: 'Desativado!',
                        text: 'Cliente desativado com sucesso!'
                    }).then(() => {
                        carregarDados();
                    });
                })
                .catch(error => {
                    console.error('Erro ao desativar cliente:', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Erro',
                        text: 'Erro ao desativar cliente.'
                    });
                });
        }
    });
}

// Ativar cliente
function ativarCliente(id) {
    let cliente = clientes.find(c => c.id === id);
    if (!cliente) return;

    Swal.fire({
        title: 'Ativar Cliente',
        text: `Tem certeza que deseja ativar o cliente "${cliente.cliente}"?`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#28a745',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sim, ativar!',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            let clienteData = {
                ...cliente,
                ativo: true
            };

            fetch(`http://localhost:3000/clientes/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(clienteData)
            })
                .then(resp => resp.json())
                .then(data => {
                    Swal.fire({
                        icon: 'success',
                        title: 'Ativado!',
                        text: 'Cliente ativado com sucesso!'
                    }).then(() => {
                        carregarDados();
                    });
                })
                .catch(error => {
                    console.error('Erro ao ativar cliente:', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Erro',
                        text: 'Erro ao ativar cliente.'
                    });
                });
        }
    });
}

// Redireciona para a página de detalhes do cliente
function verDetalhes(id) {
    localStorage.setItem('clienteIdDetalhes', id);
    window.location.href = './detalhesCliente.html';
}
// Variáveis globais
var clientes = [];
var colaboradores = [];
var modoEdicao = false;
var projetoAtual = null;

// Inicialização da página
document.addEventListener('DOMContentLoaded', function () {
    carregarDados();

    // Configura a data mínima como hoje para data de início
    let dataInicioInput = document.getElementById('dataInicio');
    let hoje = new Date().toISOString().split('T')[0];
    dataInicioInput.min = hoje;

    // Configura a data mínima para data de fim (será atualizada quando data de início for alterada)
    let dataFimInput = document.getElementById('dataFim');
    dataFimInput.min = hoje;

    // Adiciona evento para atualizar a data mínima da data de fim quando a data de início for alterada
    dataInicioInput.addEventListener('change', function () {
        dataFimInput.min = this.value;
    });

    // Verifica se é edição
    let projetoId = localStorage.getItem('projetoIdEdicao');
    if (projetoId) {
        modoEdicao = true;
        configurarModoEdicao();
        carregarProjetoParaEdicao(projetoId);
    }
});

// Configura a interface para o modo de edição
function configurarModoEdicao() {
    document.getElementById('tituloFormulario').textContent = 'Editar Projeto';
    document.getElementById('cardTitle').textContent = 'Editar Projeto';
    document.getElementById('textoBotaoSalvar').textContent = 'Atualizar Projeto';
    document.getElementById('badgeEdicao').classList.remove('d-none');
}

// Carrega todos os dados necessários
function carregarDados() {
    Promise.all([
        fetch('http://localhost:3000/clientes').then(resp => resp.json()),
        fetch('http://localhost:3000/colaboradores').then(resp => resp.json())
    ]).then(([clientesData, colaboradoresData]) => {
        clientes = clientesData;
        colaboradores = colaboradoresData;

        carregarSelectClientes();
        carregarSelectGestores();

        // Se estamos no modo edição e já temos o projeto carregado, preenchemos os selects
        if (modoEdicao && projetoAtual) {
            preencherFormularioComDadosProjeto();
        }
    }).catch(error => {
        console.error('Erro ao carregar dados:', error);
        Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: 'Erro ao carregar dados do servidor.'
        });
    });
}

// Carrega o select de clientes - ATUALIZADO
function carregarSelectClientes() {
    let selectCliente = document.getElementById('cliente');
    selectCliente.innerHTML = '<option value="">Selecione um cliente</option>';

    // ATUALIZAÇÃO: Filtra apenas clientes ativos
    let clientesAtivos = clientes.filter(cliente => cliente.ativo);

    clientesAtivos.forEach(cliente => {
        let option = document.createElement('option');
        option.value = cliente.id;
        option.textContent = cliente.cliente;
        selectCliente.appendChild(option);
    });
}

// Carrega o select de gestores
function carregarSelectGestores() {
    let selectGestor = document.getElementById('gestor');
    selectGestor.innerHTML = '<option value="">Selecione um gestor</option>';

    // Filtra apenas colaboradores que são gestores
    let gestores = colaboradores.filter(colab => colab.cargo === 'Gestor');

    gestores.forEach(gestor => {
        let option = document.createElement('option');
        option.value = gestor.id;
        option.textContent = gestor.nomeCompleto;
        selectGestor.appendChild(option);
    });
}

// Carrega projeto para edição
function carregarProjetoParaEdicao(projetoId) {
    fetch(`http://localhost:3000/projetos/${projetoId}`)
        .then(resp => {
            if (!resp.ok) {
                throw new Error('Projeto não encontrado');
            }
            return resp.json();
        })
        .then(projeto => {
            projetoAtual = projeto;

            // Se os selects já foram carregados, preenchemos o formulário
            if (clientes.length > 0 && colaboradores.length > 0) {
                preencherFormularioComDadosProjeto();
            }

            // Exibe o ID do projeto no cabeçalho
            document.getElementById('idProjetoDisplay').textContent = `ID: ${projeto.id}`;
        })
        .catch(error => {
            console.error('Erro ao carregar projeto:', error);
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Erro ao carregar dados do projeto. O projeto pode não existir.'
            }).then(() => {
                // Redireciona de volta para a lista em caso de erro
                window.location.href = './paginaPrincipal.html';
            });
        });
}

// Preenche o formulário com os dados do projeto atual - ATUALIZADO
function preencherFormularioComDadosProjeto() {
    if (!projetoAtual) return;

    document.getElementById('projetoId').value = projetoAtual.id;
    document.getElementById('nomeProjeto').value = projetoAtual.projeto;
    document.getElementById('orcamento').value = projetoAtual.orcamento;

    // Formata as datas para o formato do input date (YYYY-MM-DD)
    let dataInicio = new Date(projetoAtual.dataInicio).toISOString().split('T')[0];
    let dataFim = projetoAtual.dataFim ?
        new Date(projetoAtual.dataFim).toISOString().split('T')[0] : '';

    document.getElementById('dataInicio').value = dataInicio;
    document.getElementById('dataFim').value = dataFim;

    // Verifica se o cliente atual está ativo
    let clienteAtual = clientes.find(c => c.id === projetoAtual.clienteId);
    if (clienteAtual && clienteAtual.ativo) {
        document.getElementById('cliente').value = projetoAtual.clienteId;
    } else {
        // Se o cliente está inativo, mostra mensagem e não seleciona
        console.warn('Cliente do projeto está inativo:', projetoAtual.clienteId);
        // Mostrar alerta para o usuário
        Swal.fire({
            icon: 'warning',
            title: 'Cliente Inativo',
            text: 'O cliente vinculado a este projeto está inativo. Selecione um cliente ativo.',
            timer: 3000
        });
    }

    // Seleciona o gestor correto
    let selectGestor = document.getElementById('gestor');
    selectGestor.value = projetoAtual.gestorId;

    // Atualiza a data mínima da data de fim baseado na data de início
    let dataFimInput = document.getElementById('dataFim');
    dataFimInput.min = dataInicio;
}

// Validações do formulário
function validarFormulario() {
    let nomeProjeto = document.getElementById('nomeProjeto').value.trim();
    let clienteId = document.getElementById('cliente').value;
    let gestorId = document.getElementById('gestor').value;
    let orcamento = document.getElementById('orcamento').value;
    let dataInicio = document.getElementById('dataInicio').value;
    let dataFim = document.getElementById('dataFim').value;

    let isValid = true;

    // Remove classes de inválido de todos os campos primeiro
    let campos = ['nomeProjeto', 'cliente', 'gestor', 'orcamento', 'dataInicio', 'dataFim'];
    campos.forEach(campo => {
        document.getElementById(campo).classList.remove('is-invalid');
    });

    // Valida nome do projeto (obrigatório e pelo menos 3 caracteres)
    if (!nomeProjeto || nomeProjeto.length < 3) {
        document.getElementById('nomeProjeto').classList.add('is-invalid');
        isValid = false;
    }

    // Valida cliente (obrigatório)
    if (!clienteId) {
        document.getElementById('cliente').classList.add('is-invalid');
        isValid = false;
    }

    // Valida gestor (obrigatório)
    if (!gestorId) {
        document.getElementById('gestor').classList.add('is-invalid');
        isValid = false;
    }

    // Valida orçamento (obrigatório, numérico e positivo)
    if (!orcamento || parseFloat(orcamento) <= 0) {
        document.getElementById('orcamento').classList.add('is-invalid');
        isValid = false;
    }

    // Valida data de início (obrigatório)
    if (!dataInicio) {
        document.getElementById('dataInicio').classList.add('is-invalid');
        isValid = false;
    }

    // Valida data de fim (obrigatório e deve ser maior que data de início)
    if (!dataFim) {
        document.getElementById('dataFim').classList.add('is-invalid');
        isValid = false;
    } else if (dataFim <= dataInicio) {
        document.getElementById('dataFim').classList.add('is-invalid');
        isValid = false;
    }

    return isValid;
}

// Salva projeto (cria ou atualiza)
function salvarProjeto() {
    // Validações
    if (!validarFormulario()) {
        Swal.fire({
            icon: 'warning',
            title: 'Campos inválidos',
            text: 'Por favor, corrija os campos destacados em vermelho.'
        });
        return;
    }

    // Obtém os valores do formulário
    let nomeProjeto = document.getElementById('nomeProjeto').value.trim();
    let clienteId = document.getElementById('cliente').value;
    let gestorId = document.getElementById('gestor').value;
    let orcamento = parseFloat(document.getElementById('orcamento').value);
    let dataInicio = document.getElementById('dataInicio').value;
    let dataFim = document.getElementById('dataFim').value;
    let id = document.getElementById('projetoId').value;

    // Prepara dados do projeto
    let projetoData = {
        projeto: nomeProjeto,
        clienteId: clienteId,
        gestorId: gestorId,
        orcamento: orcamento,
        dataInicio: new Date(dataInicio).toISOString(),
        dataFim: new Date(dataFim).toISOString()
    };

    // Se é edição
    if (modoEdicao && id) {
        projetoData.id = id;
        fetch(`http://localhost:3000/projetos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(projetoData)
        })
            .then(resp => {
                if (!resp.ok) {
                    throw new Error('Erro ao atualizar projeto');
                }
                return resp.json();
            })
            .then(data => {
                Swal.fire({
                    icon: 'success',
                    title: 'Sucesso!',
                    text: 'Projeto atualizado com sucesso!'
                }).then(() => {
                    limparLocalStorageERedirecionar();
                });
            })
            .catch(error => {
                console.error('Erro ao atualizar projeto:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: 'Erro ao atualizar projeto.'
                });
            });
    } else {
        // Se é criação
        projetoData.id = 'p' + Math.random().toString(36).substr(2, 9);

        fetch('http://localhost:3000/projetos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(projetoData)
        })
            .then(resp => {
                if (!resp.ok) {
                    throw new Error('Erro ao criar projeto');
                }
                return resp.json();
            })
            .then(data => {
                Swal.fire({
                    icon: 'success',
                    title: 'Sucesso!',
                    text: 'Projeto criado com sucesso!'
                }).then(() => {
                    window.location.href = './paginaPrincipal.html';
                });
            })
            .catch(error => {
                console.error('Erro ao criar projeto:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: 'Erro ao criar projeto.'
                });
            });
    }
}

// Cancela e volta para a lista
function cancelar() {
    Swal.fire({
        title: 'Tem certeza?',
        text: 'As alterações não salvas serão perdidas.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sim, cancelar',
        cancelButtonText: 'Continuar editando'
    }).then((result) => {
        if (result.isConfirmed) {
            limparLocalStorageERedirecionar();
        }
    });
}

// Limpa localStorage e redireciona para a página principal
function limparLocalStorageERedirecionar() {
    localStorage.removeItem('projetoIdEdicao');
    window.location.href = './paginaPrincipal.html';
}
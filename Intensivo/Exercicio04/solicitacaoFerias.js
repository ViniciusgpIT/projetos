// Página – Solicitação de Férias
// Formulário para criação de um novo pedido de férias.
// Campos obrigatórios:
// Colaborador – Select preenchido com todos os colaboradores
// Data de Início – Campo de data.
// Quantidade de Dias – Select com as opções 7 ou 15 dias.
// Ao salvar:
// O status inicial deve ser “Pendente”.
// O campo motivo deve iniciar como string vazia.
// Validações:
// Todos os campos devem ser preenchidos.
// A data deve ser futura.

document.addEventListener('DOMContentLoaded', function () {
    // Preenche o select de colaboradores
    carregarColaboradores();

    // Configura a data mínima como amanhã
    const dataInicioInput = document.getElementById('dataInicio');
    const amanha = new Date();
    amanha.setDate(amanha.getDate() + 1);
    dataInicioInput.min = amanha.toISOString().split('T')[0];

    // Adiciona o evento de submit ao formulário
    document.getElementById('formSolicitacaoFerias').addEventListener('submit', function (event) {
        event.preventDefault();
        criarSolicitacaoFerias();
    });
});

// Função para carregar colaboradores no select
function carregarColaboradores() {
    fetch('http://localhost:3000/colaboradores')
        .then(resp => resp.json())
        .then(colaboradores => {
            const selectColaborador = document.getElementById('colaborador');

            colaboradores.forEach(colaborador => {
                const option = document.createElement('option');
                option.value = colaborador.id;
                option.textContent = colaborador.nome;
                selectColaborador.appendChild(option);
            });
        })
        .catch(error => {
            console.error('Erro ao carregar colaboradores:', error);
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Erro ao carregar a lista de colaboradores.'
            });
        });
}

// Função para criar a solicitação de férias
function criarSolicitacaoFerias() {
    // Obtém os valores do formulário
    const colaboradorId = document.getElementById('colaborador').value;
    const dataInicio = document.getElementById('dataInicio').value;
    const qtdDias = document.getElementById('qtdDias').value;
    const motivo = document.getElementById('motivo').value;

    // Validações
    if (!colaboradorId || !dataInicio || !qtdDias || !motivo) {
        Swal.fire({
            icon: 'warning',
            title: 'Campos obrigatórios',
            text: 'Todos os campos são obrigatórios.'
        });
        return;
    }

    // Valida se a data é futura
    const dataEscolhida = new Date(dataInicio);
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0); // Zera as horas para comparar apenas a data

    if (dataEscolhida <= hoje) {
        Swal.fire({
            icon: 'warning',
            title: 'Data inválida',
            text: 'A data de início deve ser futura.'
        });
        return;
    }

    // Gera um ID único para a nova solicitação
    const novoId = 'f' + Math.random().toString(36).substr(2, 9);

    // Cria o objeto da nova solicitação
    const novaSolicitacao = {
        id: novoId,
        status: 'Pendente',
        colaboradorId: colaboradorId,
        dataInicio: new Date(dataInicio).toISOString(),
        qtdDias: parseInt(qtdDias),
        motivo: motivo
    };

    // Envia a solicitação para a API
    fetch('http://localhost:3000/ferias', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(novaSolicitacao)
    })
        .then(resp => {
            if (resp.ok) {
                return resp.json();
            } else {
                throw new Error('Erro ao criar solicitação');
            }
        })
        .then(data => {
            Swal.fire({
                icon: 'success',
                title: 'Sucesso!',
                text: 'Solicitação de férias criada com sucesso!',
                confirmButtonText: 'OK'
            }).then((result) => {
                if (result.isConfirmed) {
                    // Redireciona para a lista de férias
                    window.location.href = './listaDeFerias.html';
                }
            });
        })
        .catch(error => {
            console.error('Erro ao criar solicitação:', error);
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Erro ao criar solicitação de férias.'
            });
        });
}
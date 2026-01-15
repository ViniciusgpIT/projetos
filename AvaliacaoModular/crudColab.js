// Variáveis globais
var colaboradores = [];

// Inicialização da página
document.addEventListener('DOMContentLoaded', function () {
    carregarColaboradores();
});

// Carrega todos os colaboradores
function carregarColaboradores() {
    fetch('http://localhost:3000/colaboradores')
        .then(resp => resp.json())
        .then(colaboradoresData => {
            colaboradores = colaboradoresData;
            carregarTabela();
        })
        .catch(error => {
            console.error('Erro ao carregar colaboradores:', error);
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Erro ao carregar dados dos colaboradores.'
            });
        });
}

// Carrega a tabela de colaboradores
function carregarTabela() {
    let corpoTabela = document.getElementById('corpoDaTabela');
    corpoTabela.innerHTML = '';

    if (colaboradores.length === 0) {
        let linha = `
            <tr>
                <td colspan="3" class="text-center py-4">
                    <i class="fas fa-inbox fa-2x text-muted mb-2"></i>
                    <p class="text-muted">Nenhum colaborador encontrado.</p>
                </td>
            </tr>
        `;
        corpoTabela.innerHTML = linha;
        document.getElementById('contadorColaboradores').textContent = '0 colaboradores';
        return;
    }

    colaboradores.forEach(colaborador => {
        let linha = `
            <tr>
                <td class="align-middle">${colaborador.nomeCompleto}</td>
                <td class="align-middle">
                    <span class="badge badge-cargo">${colaborador.cargo}</span>
                </td>
                <td class="text-center align-middle">
                    <button type="button" class="btn btn-warning btn-sm btn-action" onclick="editarColaborador('${colaborador.id}')">
                        <i class="fas fa-edit mr-1"></i> Editar
                    </button>
                    <button type="button" class="btn btn-danger btn-sm btn-action" onclick="excluirColaborador('${colaborador.id}')">
                        <i class="fas fa-trash mr-1"></i> Excluir
                    </button>
                </td>
            </tr>
        `;
        corpoTabela.innerHTML += linha;
    });

    document.getElementById('contadorColaboradores').textContent = `${colaboradores.length} colaborador(es)`;
}

// Abre modal para adicionar colaborador
function abrirModalAdicionar() {
    document.getElementById('modalColaboradorLabel').textContent = 'Adicionar Colaborador';
    document.getElementById('formColaborador').reset();
    document.getElementById('colaboradorId').value = '';

    // Remove classes de validação
    let form = document.getElementById('formColaborador');
    let inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
    });

    $('#modalColaborador').modal('show');
}

// Abre modal para editar colaborador
function editarColaborador(id) {
    let colaborador = colaboradores.find(c => c.id === id);
    if (!colaborador) return;

    document.getElementById('modalColaboradorLabel').textContent = 'Editar Colaborador';
    document.getElementById('colaboradorId').value = colaborador.id;
    document.getElementById('nomeCompleto').value = colaborador.nomeCompleto;
    document.getElementById('cargo').value = colaborador.cargo;

    // Remove classes de validação
    let form = document.getElementById('formColaborador');
    let inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
    });

    $('#modalColaborador').modal('show');
}

// Validações do formulário
function validarFormulario() {
    let nomeCompleto = document.getElementById('nomeCompleto').value.trim();
    let cargo = document.getElementById('cargo').value;

    let isValid = true;

    // Valida nome completo
    if (!nomeCompleto) {
        document.getElementById('nomeCompleto').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('nomeCompleto').classList.remove('is-invalid');
    }

    // Valida cargo
    if (!cargo) {
        document.getElementById('cargo').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('cargo').classList.remove('is-invalid');
    }

    return isValid;
}

// Salva colaborador (cria ou atualiza)
function salvarColaborador() {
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
    let nomeCompleto = document.getElementById('nomeCompleto').value.trim();
    let cargo = document.getElementById('cargo').value;
    let id = document.getElementById('colaboradorId').value;

    // Prepara dados do colaborador
    let colaboradorData = {
        nomeCompleto: nomeCompleto,
        cargo: cargo
    };

    // Verifica se o nome já existe (exceto para o próprio colaborador em edição)
    let nomeExistente = colaboradores.find(c =>
        c.nomeCompleto.toLowerCase() === nomeCompleto.toLowerCase() && c.id !== id
    );
    if (nomeExistente) {
        Swal.fire({
            icon: 'error',
            title: 'Nome já existe',
            text: 'Já existe um colaborador com este nome.'
        });
        return;
    }

    // Se é edição
    if (id) {
        colaboradorData.id = id;
        fetch(`http://localhost:3000/colaboradores/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(colaboradorData)
        })
            .then(resp => resp.json())
            .then(data => {
                $('#modalColaborador').modal('hide');
                Swal.fire({
                    icon: 'success',
                    title: 'Sucesso!',
                    text: 'Colaborador atualizado com sucesso!'
                }).then(() => {
                    carregarColaboradores();
                });
            })
            .catch(error => {
                console.error('Erro ao atualizar colaborador:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: 'Erro ao atualizar colaborador.'
                });
            });
    } else {
        // Se é criação
        colaboradorData.id = 'colab' + Math.random().toString(36).substr(2, 9);

        fetch('http://localhost:3000/colaboradores', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(colaboradorData)
        })
            .then(resp => resp.json())
            .then(data => {
                $('#modalColaborador').modal('hide');
                Swal.fire({
                    icon: 'success',
                    title: 'Sucesso!',
                    text: 'Colaborador criado com sucesso!'
                }).then(() => {
                    carregarColaboradores();
                });
            })
            .catch(error => {
                console.error('Erro ao criar colaborador:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: 'Erro ao criar colaborador.'
                });
            });
    }
}

// Exclui colaborador
function excluirColaborador(id) {
    let colaborador = colaboradores.find(c => c.id === id);
    if (!colaborador) return;

    // Verifica se o colaborador está sendo usado em algum projeto
    fetch('http://localhost:3000/projetos')
        .then(resp => resp.json())
        .then(projetos => {
            let projetosComColaborador = projetos.filter(projeto =>
                projeto.gestorId === id
            );

            // Verifica se o colaborador está sendo usado como gerente comercial em algum cliente
            fetch('http://localhost:3000/clientes')
                .then(resp => resp.json())
                .then(clientes => {
                    let clientesComColaborador = clientes.filter(cliente =>
                        cliente.comercialId === id
                    );

                    if (projetosComColaborador.length > 0 || clientesComColaborador.length > 0) {
                        let mensagem = 'Não é possível excluir este colaborador pois está vinculado a:';

                        if (projetosComColaborador.length > 0) {
                            mensagem += `\n• ${projetosComColaborador.length} projeto(s)`;
                        }

                        if (clientesComColaborador.length > 0) {
                            mensagem += `\n• ${clientesComColaborador.length} cliente(s)`;
                        }

                        Swal.fire({
                            icon: 'error',
                            title: 'Não é possível excluir',
                            text: mensagem
                        });
                        return;
                    }

                    // Se não há vínculos, prossegue com a exclusão
                    Swal.fire({
                        title: 'Tem certeza?',
                        text: `Deseja excluir o colaborador "${colaborador.nomeCompleto}"?`,
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#d33',
                        cancelButtonColor: '#3085d6',
                        confirmButtonText: 'Sim, excluir!',
                        cancelButtonText: 'Cancelar'
                    }).then((result) => {
                        if (result.isConfirmed) {
                            fetch(`http://localhost:3000/colaboradores/${id}`, {
                                method: 'DELETE'
                            })
                                .then(resp => {
                                    if (resp.ok) {
                                        Swal.fire({
                                            icon: 'success',
                                            title: 'Excluído!',
                                            text: 'Colaborador excluído com sucesso!'
                                        }).then(() => {
                                            carregarColaboradores();
                                        });
                                    } else {
                                        throw new Error('Erro ao excluir');
                                    }
                                })
                                .catch(error => {
                                    console.error('Erro ao excluir colaborador:', error);
                                    Swal.fire({
                                        icon: 'error',
                                        title: 'Erro',
                                        text: 'Erro ao excluir colaborador.'
                                    });
                                });
                        }
                    });
                })
                .catch(error => {
                    console.error('Erro ao verificar clientes:', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Erro',
                        text: 'Erro ao verificar vínculos do colaborador.'
                    });
                });
        })
        .catch(error => {
            console.error('Erro ao verificar projetos:', error);
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Erro ao verificar vínculos do colaborador.'
            });
        });
}
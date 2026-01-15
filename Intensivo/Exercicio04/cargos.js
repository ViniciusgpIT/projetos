// Página – CRUD de Cargos
// Exibir tabela com:
// Nome do Cargo
// Campo booleano “É Gestor?”
// Permitir adicionar, editar e excluir cargos.
// Formulário de cadastro/edição com os campos:
// Nome (obrigatório)
// É Gestor? (checkbox ou select booleano)
// Validações:
// Nome obrigatório e com pelo menos 3 caracteres.

// Variáveis globais
let cargos = [];

// Inicialização da página
document.addEventListener('DOMContentLoaded', function () {
    carregarCargos();
});

// Carrega todos os cargos
function carregarCargos() {
    fetch('http://localhost:3000/cargos')
        .then(resp => resp.json())
        .then(cargosData => {
            cargos = cargosData;
            carregarTabela();
        })
        .catch(error => {
            console.error('Erro ao carregar cargos:', error);
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Erro ao carregar dados dos cargos.'
            });
        });
}

// Carrega a tabela de cargos
function carregarTabela() {
    const corpoTabela = document.getElementById('corpoDaTabela');
    corpoTabela.innerHTML = '';

    cargos.forEach(cargo => {
        const badgeClass = cargo.gestor ? 'badge-gestor' : 'badge-nao-gestor';
        const badgeText = cargo.gestor ? 'Sim' : 'Não';

        const linha = `
            <tr>
                <td class="align-middle">${cargo.nome}</td>
                <td class="align-middle">
                    <span class="badge ${badgeClass}">${badgeText}</span>
                </td>
                <td class="text-center align-middle">
                    <button type="button" class="btn btn-warning btn-sm btn-action" onclick="editarCargo('${cargo.id}')">
                        <i class="fas fa-edit mr-1"></i> Editar
                    </button>
                    <button type="button" class="btn btn-danger btn-sm btn-action" onclick="excluirCargo('${cargo.id}')">
                        <i class="fas fa-trash mr-1"></i> Excluir
                    </button>
                </td>
            </tr>
        `;
        corpoTabela.innerHTML += linha;
    });
}

// Abre modal para adicionar cargo
function abrirModalAdicionar() {
    document.getElementById('modalCargoLabel').textContent = 'Adicionar Cargo';
    document.getElementById('formCargo').reset();
    document.getElementById('cargoId').value = '';

    // Remove classes de validação
    const form = document.getElementById('formCargo');
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
    });

    $('#modalCargo').modal('show');
}

// Abre modal para editar cargo
function editarCargo(id) {
    const cargo = cargos.find(c => c.id === id);
    if (!cargo) return;

    document.getElementById('modalCargoLabel').textContent = 'Editar Cargo';
    document.getElementById('cargoId').value = cargo.id;
    document.getElementById('nome').value = cargo.nome;
    document.getElementById('gestor').checked = cargo.gestor;

    // Remove classes de validação
    const form = document.getElementById('formCargo');
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
    });

    $('#modalCargo').modal('show');
}

// Validações do formulário
function validarFormulario() {
    const nome = document.getElementById('nome').value.trim();

    let isValid = true;

    // Valida nome (obrigatório e pelo menos 3 caracteres)
    if (!nome || nome.length < 3) {
        document.getElementById('nome').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('nome').classList.remove('is-invalid');
    }

    return isValid;
}

// Salva cargo (cria ou atualiza)
function salvarCargo() {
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
    const nome = document.getElementById('nome').value.trim();
    const gestor = document.getElementById('gestor').checked;
    const id = document.getElementById('cargoId').value;

    // Prepara dados do cargo
    const cargoData = {
        nome: nome,
        gestor: gestor
    };

    // Verifica se o nome já existe (exceto para o próprio cargo em edição)
    const nomeExistente = cargos.find(c =>
        c.nome.toLowerCase() === nome.toLowerCase() && c.id !== id
    );
    if (nomeExistente) {
        Swal.fire({
            icon: 'error',
            title: 'Nome já existe',
            text: 'Já existe um cargo com este nome.'
        });
        return;
    }

    // Se é edição
    if (id) {
        cargoData.id = id;
        fetch(`http://localhost:3000/cargos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(cargoData)
        })
            .then(resp => resp.json())
            .then(data => {
                $('#modalCargo').modal('hide');
                Swal.fire({
                    icon: 'success',
                    title: 'Sucesso!',
                    text: 'Cargo atualizado com sucesso!'
                }).then(() => {
                    carregarCargos();
                });
            })
            .catch(error => {
                console.error('Erro ao atualizar cargo:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: 'Erro ao atualizar cargo.'
                });
            });
    } else {
        // Se é criação
        cargoData.id = 'cargo' + Math.random().toString(36).substr(2, 9);

        fetch('http://localhost:3000/cargos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(cargoData)
        })
            .then(resp => resp.json())
            .then(data => {
                $('#modalCargo').modal('hide');
                Swal.fire({
                    icon: 'success',
                    title: 'Sucesso!',
                    text: 'Cargo criado com sucesso!'
                }).then(() => {
                    carregarCargos();
                });
            })
            .catch(error => {
                console.error('Erro ao criar cargo:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: 'Erro ao criar cargo.'
                });
            });
    }
}

// Exclui cargo
function excluirCargo(id) {
    const cargo = cargos.find(c => c.id === id);
    if (!cargo) return;

    // Verifica se há colaboradores vinculados a este cargo
    fetch('http://localhost:3000/colaboradores')
        .then(resp => resp.json())
        .then(colaboradores => {
            const colaboradoresComCargo = colaboradores.filter(colab => colab.cargoId === id);

            if (colaboradoresComCargo.length > 0) {
                Swal.fire({
                    icon: 'error',
                    title: 'Não é possível excluir',
                    text: `Existem ${colaboradoresComCargo.length} colaborador(es) vinculado(s) a este cargo. Remova os vínculos antes de excluir.`
                });
                return;
            }

            // Se não há colaboradores vinculados, prossegue com a exclusão
            Swal.fire({
                title: 'Tem certeza?',
                text: `Deseja excluir o cargo "${cargo.nome}"?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#3085d6',
                confirmButtonText: 'Sim, excluir!',
                cancelButtonText: 'Cancelar'
            }).then((result) => {
                if (result.isConfirmed) {
                    fetch(`http://localhost:3000/cargos/${id}`, {
                        method: 'DELETE'
                    })
                        .then(resp => {
                            if (resp.ok) {
                                Swal.fire({
                                    icon: 'success',
                                    title: 'Excluído!',
                                    text: 'Cargo excluído com sucesso!'
                                }).then(() => {
                                    carregarCargos();
                                });
                            } else {
                                throw new Error('Erro ao excluir');
                            }
                        })
                        .catch(error => {
                            console.error('Erro ao excluir cargo:', error);
                            Swal.fire({
                                icon: 'error',
                                title: 'Erro',
                                text: 'Erro ao excluir cargo.'
                            });
                        });
                }
            });
        })
        .catch(error => {
            console.error('Erro ao verificar colaboradores:', error);
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Erro ao verificar vínculos do cargo.'
            });
        });
}
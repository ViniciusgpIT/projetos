// Página – CRUD de Colaboradores(y)
// Exibir uma tabela com todos os colaboradores mostrando:(y)
// Nome Completo, CPF, E-mail, Cargo, Gestor.(y)
// Botões para Adicionar, Editar e Excluir colaboradores.(y)
// Formulário de cadastro/edição com os campos:(y)
// Nome Completo(y)
// CPF(y)
// E-mail(y)
// Cargo – Select preenchido com dados de /cargos.(y)
// Gestor – Select preenchido com colaboradores que tenham cargo de gestão.(y)
// Regras:(y)
// Se o cargo selecionado tiver a propriedade "gestor": true, não mostrar o campo Gestor.(y)
// Validações:(y)
// Nome, CPF, e E-mail obrigatórios.(y)
// CPF deve conter 11 dígitos numéricos válidos.(y)
// E-mail deve ter formato válido.(y)
// Cargo obrigatório.(y)

// Variáveis globais
let colaboradores = [];
let cargos = [];
let gestores = [];

// Inicialização da página
document.addEventListener('DOMContentLoaded', function () {
    carregarDados();

    // Configura máscara para CPF
    document.getElementById('cpf').addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length <= 11) {
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = value;
        }
    });
});

// Carrega todos os dados necessários
function carregarDados() {
    Promise.all([
        fetch('http://localhost:3000/colaboradores').then(resp => resp.json()),
        fetch('http://localhost:3000/cargos').then(resp => resp.json())
    ]).then(([colaboradoresData, cargosData]) => {
        colaboradores = colaboradoresData;
        cargos = cargosData;

        // Filtra apenas os gestores
        gestores = colaboradores.filter(colab => {
            const cargo = cargos.find(c => c.id === colab.cargoId);
            return cargo && cargo.gestor;
        });

        carregarTabela();
        carregarSelectCargos();
        carregarSelectGestores();
    }).catch(error => {
        console.error('Erro ao carregar dados:', error);
        Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: 'Erro ao carregar dados.'
        });
    });
}

// Carrega a tabela de colaboradores
function carregarTabela() {
    const corpoTabela = document.getElementById('corpoDaTabela');
    corpoTabela.innerHTML = '';

    colaboradores.forEach(colaborador => {
        const cargo = cargos.find(c => c.id === colaborador.cargoId);
        const gestor = colaboradores.find(c => c.id === colaborador.gestorId);

        const linha = `
            <tr>
                <td class="align-middle">${colaborador.nome}</td>
                <td class="align-middle">${formatarCPF(colaborador.cpf)}</td>
                <td class="align-middle">${colaborador.email}</td>
                <td class="align-middle">${cargo ? cargo.nome : 'N/A'}</td>
                <td class="align-middle">${gestor ? gestor.nome : 'N/A'}</td>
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
}

// Carrega o select de cargos
function carregarSelectCargos() {
    const selectCargo = document.getElementById('cargo');
    selectCargo.innerHTML = '<option value="">Selecione um cargo</option>';

    cargos.forEach(cargo => {
        const option = document.createElement('option');
        option.value = cargo.id;
        option.textContent = cargo.nome;
        option.dataset.gestor = cargo.gestor;
        selectCargo.appendChild(option);
    });

    // Adiciona evento para mostrar/ocultar campo gestor
    selectCargo.addEventListener('change', function () {
        const selectedOption = this.options[this.selectedIndex];
        const isGestor = selectedOption.dataset.gestor === 'true';

        const gestorGroup = document.getElementById('gestorGroup');
        if (isGestor) {
            gestorGroup.style.display = 'none';
            document.getElementById('gestor').value = '';
        } else {
            gestorGroup.style.display = 'block';
        }
    });
}

// Carrega o select de gestores
function carregarSelectGestores() {
    const selectGestor = document.getElementById('gestor');
    selectGestor.innerHTML = '<option value="">Selecione um gestor</option>';

    gestores.forEach(gestor => {
        const option = document.createElement('option');
        option.value = gestor.id;
        option.textContent = gestor.nome;
        selectGestor.appendChild(option);
    });
}

// Formata CPF
function formatarCPF(cpf) {
    if (!cpf) return '';
    cpf = cpf.replace(/\D/g, '');
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

// Valida CPF
function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    if (cpf.length !== 11) return false;

    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1+$/.test(cpf)) return false;

    // Validação básica do CPF (algoritmo de validação)
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf.charAt(i)) * (10 - i);
    }
    let resto = soma % 11;
    let digito1 = resto < 2 ? 0 : 11 - resto;

    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf.charAt(i)) * (11 - i);
    }
    resto = soma % 11;
    let digito2 = resto < 2 ? 0 : 11 - resto;

    return digito1 === parseInt(cpf.charAt(9)) && digito2 === parseInt(cpf.charAt(10));
}

// Valida e-mail
function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Abre modal para adicionar colaborador
function abrirModalAdicionar() {
    document.getElementById('modalColaboradorLabel').textContent = 'Adicionar Colaborador';
    document.getElementById('formColaborador').reset();
    document.getElementById('colaboradorId').value = '';
    document.getElementById('gestorGroup').style.display = 'block';

    // Remove classes de validação
    const form = document.getElementById('formColaborador');
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
    });

    $('#modalColaborador').modal('show');
}

// Abre modal para editar colaborador
function editarColaborador(id) {
    const colaborador = colaboradores.find(c => c.id === id);
    if (!colaborador) return;

    document.getElementById('modalColaboradorLabel').textContent = 'Editar Colaborador';
    document.getElementById('colaboradorId').value = colaborador.id;
    document.getElementById('nome').value = colaborador.nome;
    document.getElementById('cpf').value = formatarCPF(colaborador.cpf);
    document.getElementById('email').value = colaborador.email;
    document.getElementById('cargo').value = colaborador.cargoId;
    document.getElementById('gestor').value = colaborador.gestorId || '';

    // Mostra/oculta campo gestor baseado no cargo selecionado
    const cargoSelect = document.getElementById('cargo');
    const selectedOption = cargoSelect.options[cargoSelect.selectedIndex];
    const isGestor = selectedOption ? selectedOption.dataset.gestor === 'true' : false;

    const gestorGroup = document.getElementById('gestorGroup');
    if (isGestor) {
        gestorGroup.style.display = 'none';
    } else {
        gestorGroup.style.display = 'block';
    }

    // Remove classes de validação
    const form = document.getElementById('formColaborador');
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
    });

    $('#modalColaborador').modal('show');
}

// Salva colaborador (cria ou atualiza)
function salvarColaborador() {
    // Validações
    const nome = document.getElementById('nome').value.trim();
    const cpf = document.getElementById('cpf').value;
    const email = document.getElementById('email').value.trim();
    const cargoId = document.getElementById('cargo').value;
    const gestorId = document.getElementById('gestor').value;
    const id = document.getElementById('colaboradorId').value;

    let isValid = true;

    // Valida nome
    if (!nome) {
        document.getElementById('nome').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('nome').classList.remove('is-invalid');
    }

    // Valida CPF
    const cpfNumerico = cpf.replace(/\D/g, '');
    if (!cpf || !validarCPF(cpfNumerico)) {
        document.getElementById('cpf').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('cpf').classList.remove('is-invalid');
    }

    // Valida e-mail
    if (!email || !validarEmail(email)) {
        document.getElementById('email').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('email').classList.remove('is-invalid');
    }

    // Valida cargo
    if (!cargoId) {
        document.getElementById('cargo').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('cargo').classList.remove('is-invalid');
    }

    if (!isValid) {
        Swal.fire({
            icon: 'warning',
            title: 'Campos inválidos',
            text: 'Por favor, corrija os campos destacados.'
        });
        return;
    }

    // Prepara dados do colaborador
    const colaboradorData = {
        nome: nome,
        cpf: cpfNumerico,
        email: email,
        cargoId: cargoId,
        gestorId: gestorId || ''
    };

    // Verifica se o CPF já existe (exceto para o próprio colaborador em edição)
    const cpfExistente = colaboradores.find(c =>
        c.cpf === cpfNumerico && c.id !== id
    );
    if (cpfExistente) {
        Swal.fire({
            icon: 'error',
            title: 'CPF já cadastrado',
            text: 'Já existe um colaborador com este CPF.'
        });
        return;
    }

    // Verifica se o e-mail já existe (exceto para o próprio colaborador em edição)
    const emailExistente = colaboradores.find(c =>
        c.email === email && c.id !== id
    );
    if (emailExistente) {
        Swal.fire({
            icon: 'error',
            title: 'E-mail já cadastrado',
            text: 'Já existe um colaborador com este e-mail.'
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
                    carregarDados();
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
        colaboradorData.id = 'c' + Math.random().toString(36).substr(2, 9);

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
                    carregarDados();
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
    const colaborador = colaboradores.find(c => c.id === id);
    if (!colaborador) return;

    Swal.fire({
        title: 'Tem certeza?',
        text: `Deseja excluir o colaborador "${colaborador.nome}"?`,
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
                            carregarDados();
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
}
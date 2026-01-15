// Página – Detalhes do Pedido de Férias
// Exibir todas as informações do pedido selecionado:
// Nome do colaborador(y)
// Cargo(y)
// Gestor responsável(y)
// Data de início(y)
// Quantidade de dias(y)
// Status atual(y)
// Exibir ao final dois botões:(y)
// Aprovar Férias(y)
// Reprovar Férias(y)
// Caso o pedido seja reprovado, o sistema deve exigir o motivo da reprovação antes de salvar.(y)
// Após a ação, o status deve ser atualizado no JSON - Server para “Aprovado” ou “Reprovado”.(y)

function getDetalhes() {
    document.getElementById('corpoDaTabela').innerHTML = ''
    let idFerias = localStorage.getItem('id')

    fetch(`http://localhost:3000/ferias/${idFerias}`).then(resp => resp.json()).then(detalhes => {

        fetch(`http://localhost:3000/colaboradores/`).then(resp => resp.json()).then(colaboradores => {

            let colaboradoresMap = new Map()
            colaboradores.forEach(colaborador => {
                colaboradoresMap.set(colaborador.id, { cargoId: colaborador.cargoId, gestorId: colaborador.gestorId, nome: colaborador.nome })
            });
            let objColab = colaboradoresMap.get((detalhes.colaboradorId))

            fetch(`http://localhost:3000/cargos/${objColab.cargoId}`).then(resp => resp.json()).then(cargo => {

                let nome = objColab.nome

                let objGestor = colaboradoresMap.get(objColab.gestorId)
                let nomeGestor = objGestor.nome

                let dataInicio = new Date(detalhes.dataInicio)
                let data = dataInicio.toLocaleDateString('pt-BR')

                // Determinar a classe CSS baseada no status
                let statusClass = 'status-pendente';
                if (detalhes.status.toLowerCase() === 'aprovado') {
                    statusClass = 'status-aprovado';
                } else if (detalhes.status.toLowerCase() === 'negado') {
                    statusClass = 'status-negado';
                }

                let botoes = ''
                // Botões só aparecem se o status for Pendente
                if (detalhes.status === 'Pendente') {
                    botoes = `
                        <button type="button" class="btn btn-success btn-sm btn-action" onclick="aprovarFerias('${detalhes.id}')">
                            <i class="fas fa-check mr-1"></i> Aprovar
                        </button>
                        <button type="button" class="btn btn-danger btn-sm btn-action" onclick="negarFerias('${detalhes.id}')">
                            <i class="fas fa-times mr-1"></i> Negar
                        </button>
                    `
                }

                // Altera o texto do cabeçalho do motivo se o status for Negado
                if (detalhes.status === 'Negado') {
                    document.getElementById('motivoSol').innerText = 'Motivo da Negativa'
                }

                let linhaTabela = `
                    <tr>
                        <td class="align-middle">${nome}</td>
                        <td class="align-middle">${cargo.nome}</td>
                        <td class="align-middle">${nomeGestor}</td>
                        <td class="align-middle">${data}</td>
                        <td class="align-middle">${detalhes.qtdDias}</td>
                        <td class="align-middle"><span class="status-badge ${statusClass}">${detalhes.status}</span></td>
                        <td class="align-middle motivo-cell">${detalhes.motivo}</td>
                        <td class="text-center align-middle">
                            ${botoes}
                        </td>
                    </tr>
                    `
                document.getElementById('corpoDaTabela').innerHTML = linhaTabela

            })
        })
    })
}

// Função para aprovar as férias
function aprovarFerias(idFerias) {
    // Primeiro busca os dados atuais das férias
    fetch(`http://localhost:3000/ferias/${idFerias}`)
        .then(resp => resp.json())
        .then(feriasAtuais => {
            // Atualiza apenas o status mantendo os outros dados
            const dadosAtualizados = {
                ...feriasAtuais,
                status: 'Aprovado'
            };

            // Faz o PUT para atualizar
            return fetch(`http://localhost:3000/ferias/${idFerias}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dadosAtualizados)
            });
        })
        .then(resp => resp.json())
        .then(dadosAtualizados => {
            Swal.fire({
                icon: 'success',
                title: 'Sucesso!',
                text: 'Solicitação de férias aprovada com sucesso!',
                confirmButtonText: 'OK'
            }).then((result) => {
                if (result.isConfirmed) {
                    // Recarrega os detalhes para atualizar a view
                    getDetalhes();
                }
            });
        })
        .catch(error => {
            console.error('Erro ao aprovar férias:', error);
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Erro ao aprovar solicitação de férias.'
            });
        });
}

// Função para negar as férias
function negarFerias(idFerias) {
    Swal.fire({
        title: 'Informe o motivo da negação',
        input: 'text',
        inputPlaceholder: 'Digite o motivo...',
        showCancelButton: true,
        confirmButtonText: 'Confirmar',
        cancelButtonText: 'Cancelar',
        inputValidator: (value) => {
            if (!value) {
                return 'Por favor, informe o motivo da negação!';
            }
        }
    }).then((result) => {
        if (result.isConfirmed) {
            let motivoN = result.value;

            // Primeiro busca os dados atuais das férias
            fetch(`http://localhost:3000/ferias/${idFerias}`)
                .then(resp => resp.json())
                .then(feriasAtuais => {
                    // Atualiza apenas o status mantendo os outros dados
                    const dadosAtualizados = {
                        ...feriasAtuais,
                        status: 'Negado',
                        motivo: motivoN
                    };

                    // Faz o PUT para atualizar
                    return fetch(`http://localhost:3000/ferias/${idFerias}`, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(dadosAtualizados)
                    });
                })
                .then(resp => resp.json())
                .then(dadosAtualizados => {
                    Swal.fire({
                        icon: 'success',
                        title: 'Sucesso!',
                        text: 'Solicitação de férias negada com sucesso!',
                        confirmButtonText: 'OK'
                    }).then((result) => {
                        if (result.isConfirmed) {
                            // Recarrega os detalhes para atualizar a view
                            getDetalhes();
                        }
                    });
                })
                .catch(error => {
                    console.error('Erro ao negar férias:', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Erro',
                        text: 'Erro ao negar solicitação de férias.'
                    });
                });
        }
    });
}

getDetalhes()
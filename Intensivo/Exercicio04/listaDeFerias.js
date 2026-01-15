// Página – Lista de Férias
// Exibir todas as férias cadastradas no endpoint /ferias.
// Mostrar em uma tabela os campos:
// Nome do Colaborador
// Data de Início
// Quantidade de Dias
// Status (Pendente, Aprovado, Reprovado)
// Cada linha da tabela deve ter um botão “Ver Detalhes”.
// Ao clicar, o usuário deve ser levado para a página de detalhes da solicitação.

function getFerias() {
    localStorage.clear()
    document.getElementById('corpoDaTabela').innerHTML = ''

    Promise.all([
        fetch('http://localhost:3000/ferias').then(resp => resp.json()),
        fetch('http://localhost:3000/colaboradores').then(resp => resp.json()),
        fetch('http://localhost:3000/colaboradores').then(resp => resp.json())
    ]).then(([ferias, colaboradores]) => {
        let nomesColaboradores = new Map()
        colaboradores.forEach(colaborador => { nomesColaboradores.set(colaborador.id, colaborador.nome) });

        for (let i of ferias) {
            let nome = nomesColaboradores.get(i.colaboradorId)
            let dataInicio = new Date(i.dataInicio)
            let data = dataInicio.toLocaleDateString('pt-BR')

            // Determinar a classe CSS baseada no status
            let statusClass = 'status-pendente';
            if (i.status.toLowerCase() === 'aprovado') {
                statusClass = 'status-aprovado';
            } else if (i.status.toLowerCase() === 'rejeitado') {
                statusClass = 'status-rejeitado';
            }

            let linhaTabela = `
                    <tr>
                        <td class="align-middle">${nome}</td>
                        <td class="align-middle">${data}</td>
                        <td class="align-middle">${i.qtdDias}</td>
                        <td class="align-middle"><span class="${statusClass}">${i.status}</span></td>
                        <td class="text-center align-middle">
                            <button type="button" class="btn btn-info btn-sm" onclick="window.location = './detalhesFerias.html';localStorage.setItem('id','${i.id}')">
                                <i class="fas fa-eye mr-1"></i> Ver Detalhes
                            </button>
                        </td>
                    </tr>
            `
            document.getElementById('corpoDaTabela').innerHTML += linhaTabela
        }
    }).catch(error => {
        console.error('Erro ao carregar dados:', error);
        // Aqui você pode adicionar tratamento de erro, como exibir uma mensagem para o usuário
        Swal.fire("Erro ao carregar Dados!");
    });
}
getFerias()
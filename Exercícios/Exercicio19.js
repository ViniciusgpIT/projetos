// Crie uma página que exiba uma lista de funcionários a partir de um array de objetos. 
// Cada objeto deve conter, pelo menos, o nome, o cargo e o salario.
// A página deve ter:
// Um campo de texto onde o usuário digita um cargo.
// Um botão para filtrar.
// Uma <ul> onde serão exibidos os resultados.
// Ao clicar no botão, mostre apenas os funcionários cujo cargo corresponda ao valor digitado.
//  Se nenhum funcionário for encontrado, exiba uma mensagem informando isso.
const funcionarios1 = [
    { nome: "Ana Souza", cargo: "desenvolvedora", salario: 5200 },
    { nome: "Carlos Pereira", cargo: "analista", salario: 4800 },
    { nome: "Mariana Lima", cargo: "designer", salario: 4500 },
    { nome: "Lucas Martins", cargo: "desenvolvedor", salario: 5500 },
    { nome: "Fernanda Oliveira", cargo: "gerente de projetos", salario: 7200 },
    { nome: "Ricardo Santos", cargo: "suporte técnico", salario: 3500 },
    { nome: "Juliana Costa", cargo: "analista", salario: 5000 },
    { nome: "Paulo Mendes", cargo: "desenvolvedor", salario: 5300 },
    { nome: "Camila Ribeiro", cargo: "designer", salario: 4600 },
    { nome: "Eduardo Almeida", cargo: "tester", salario: 4000 },
]

function mostrarFuncionarios1() {

    document.getElementById("listaFiltro").innerHTML = ""
    // for (const i of funcionarios1) {

    //     if (String((document.getElementById("cargo").value).toLowerCase()).includes("desenvolvedor")) {
    //         if ((i.cargo).includes("desenvolvedor")) {
    //             document.getElementById("listaFiltro").innerHTML += `<li>${i.nome}</li> \n`
    //         }
    //     }
    //     if (String((document.getElementById("cargo").value).toLowerCase()).includes("analista")) {
    //         if ((i.cargo).includes("analista")) {
    //             document.getElementById("listaFiltro").innerHTML += `<li>${i.nome}</li> \n`
    //         }
    //     }
    //     if (String((document.getElementById("cargo").value).toLowerCase()).includes("designer")) {
    //         if ((i.cargo).includes("designer")) {
    //             document.getElementById("listaFiltro").innerHTML += `<li>${i.nome}</li> \n`
    //         }
    //     }
    //     if (String((document.getElementById("cargo").value).toLowerCase()).includes("gerente")) {
    //         if ((i.cargo).includes("gerente")) {
    //             document.getElementById("listaFiltro").innerHTML += `<li>${i.nome}</li> \n`
    //         }
    //     }
    //     if (String((document.getElementById("cargo").value).toLowerCase()).includes("suporte")) {
    //         if ((i.cargo).includes("suporte")) {
    //             document.getElementById("listaFiltro").innerHTML += `<li>${i.nome}</li> \n`
    //         }
    //     }
    //     if (String((document.getElementById("cargo").value).toLowerCase()).includes("tester")) {
    //         if ((i.cargo).includes("tester")) {
    //             document.getElementById("listaFiltro").innerHTML += `<li>${i.nome}</li> \n`
    //         }
    //     }
    //     if (String((document.getElementById("cargo").value).toLowerCase()).includes("desenvolvedor") != true &&
    //         String((document.getElementById("cargo").value).toLowerCase()).includes("analista") != true &&
    //         String((document.getElementById("cargo").value).toLowerCase()).includes("designer") != true &&
    //         String((document.getElementById("cargo").value).toLowerCase()).includes("gerente") != true &&
    //         String((document.getElementById("cargo").value).toLowerCase()).includes("suporte") != true &&
    //         String((document.getElementById("cargo").value).toLowerCase()).includes("tester") != true) {

    //         document.getElementById("listaFiltro").innerHTML = `Não temos nenhum funcionário com este cargo.`
    //     }
    // }
    // document.getElementById("cargo").value = ''
    let input = String(document.getElementById("cargo").value).toLowerCase()
    for (const i of funcionarios1) {
        if (i.cargo.includes(input)) {
            document.getElementById("listaFiltro").innerHTML += `<li>Nome: ${i.nome} | Cargo: ${i.cargo} | Salário: R$${i.salario}</li>`
        }
    }
    if (document.getElementById("listaFiltro").innerHTML == '' || document.getElementById("cargo").value == '') {
        document.getElementById("listaFiltro").innerHTML = `Não temos nenhum funcionário com este cargo.`
    }
    document.getElementById("cargo").value = ''
}

const funcionarios2 = [
    { nome: "Ana Souza", cargo: "Desenvolvedora", salario: 5200 },
    { nome: "Carlos Pereira", cargo: "Analista", salario: 4800 },
    { nome: "Mariana Lima", cargo: "Designer", salario: 4500 },
    { nome: "Lucas Martins", cargo: "Desenvolvedor", salario: 5500 },
    { nome: "Fernanda Oliveira", cargo: "Gerente de Projetos", salario: 7200 },
    { nome: "Ricardo Santos", cargo: "Suporte Técnico", salario: 3500 },
    { nome: "Juliana Costa", cargo: "Analista", salario: 5000 },
    { nome: "Paulo Mendes", cargo: "Desenvolvedor", salario: 5300 },
    { nome: "Camila Ribeiro", cargo: "Designer", salario: 4600 },
    { nome: "Eduardo Almeida", cargo: "Tester", salario: 4000 },
    { nome: "Sofia Carvalho", cargo: "Desenvolvedora", salario: 5600 },
    { nome: "Felipe Nunes", cargo: "Analista", salario: 5100 },
    { nome: "Laura Barros", cargo: "Designer", salario: 4700 },
    { nome: "Mateus Correia", cargo: "Desenvolvedor", salario: 5800 },
    { nome: "Isabela Castro", cargo: "Gerente de Projetos", salario: 7500 },
    { nome: "Gabriel Lima", cargo: "Suporte Técnico", salario: 3600 },
    { nome: "Renata Azevedo", cargo: "Analista", salario: 4950 },
    { nome: "André Silva", cargo: "Desenvolvedor", salario: 5400 },
    { nome: "Patrícia Gomes", cargo: "Designer", salario: 4550 },
    { nome: "Thiago Moreira", cargo: "Tester", salario: 4100 },
    { nome: "Beatriz Rocha", cargo: "Desenvolvedora", salario: 5700 },
    { nome: "Rodrigo Carvalho", cargo: "Analista", salario: 5200 },
    { nome: "Letícia Santos", cargo: "Designer", salario: 4650 },
    { nome: "Henrique Teixeira", cargo: "Desenvolvedor", salario: 5900 },
    { nome: "Cláudia Mendes", cargo: "Gerente de Projetos", salario: 7300 },
    { nome: "João Vitor", cargo: "Suporte Técnico", salario: 3400 },
    { nome: "Elisa Ribeiro", cargo: "Analista", salario: 5050 },
    { nome: "Marcelo Freitas", cargo: "Desenvolvedor", salario: 5600 },
    { nome: "Aline Lopes", cargo: "Designer", salario: 4800 },
    { nome: "Fábio Costa", cargo: "Tester", salario: 4200 },
    { nome: "Carolina Figueiredo", cargo: "Desenvolvedora", salario: 6000 },
    { nome: "Igor Fernandes", cargo: "Analista", salario: 5300 },
    { nome: "Vanessa Melo", cargo: "Designer", salario: 4700 },
    { nome: "Pedro Henrique", cargo: "Desenvolvedor", salario: 6100 },
    { nome: "Daniela Rocha", cargo: "Gerente de Projetos", salario: 7600 },
    { nome: "Lucas Barbosa", cargo: "Suporte Técnico", salario: 3550 },
    { nome: "Marcos Oliveira", cargo: "Analista", salario: 5150 },
    { nome: "Raquel Sousa", cargo: "Desenvolvedora", salario: 5750 },
    { nome: "Gustavo Nascimento", cargo: "Designer", salario: 4900 },
    { nome: "Carla Martins", cargo: "Tester", salario: 4300 },
    { nome: "Amanda Almeida", cargo: "Desenvolvedora", salario: 6200 },
    { nome: "Vitor Santos", cargo: "Analista", salario: 5400 },
    { nome: "Larissa Lima", cargo: "Designer", salario: 4750 },
    { nome: "Felipe Ferreira", cargo: "Desenvolvedor", salario: 6300 },
    { nome: "Patrícia Barros", cargo: "Gerente de Projetos", salario: 7400 },
    { nome: "Diego Matos", cargo: "Suporte Técnico", salario: 3650 },
    { nome: "Nathalia Ribeiro", cargo: "Analista", salario: 5250 },
    { nome: "João Pedro", cargo: "Desenvolvedor", salario: 5800 },
    { nome: "Camila Lopes", cargo: "Designer", salario: 4950 },
    { nome: "Alexandre Moraes", cargo: "Tester", salario: 4400 }
]

function mostrarFuncionarios2() {
    let inclusos = 0
    let soma = 0
    let media = 0
    
    document.getElementById("listaFiltro").innerHTML = ""
    let input = String(document.getElementById("cargo").value).toLowerCase()
    if (input == '') {
        alert("Campo não preenchido!")
        return "Obrigado"
    }

    for (const i of funcionarios2) {
        if (i.cargo.toLowerCase().includes(input)) {
            document.getElementById("listaFiltro").innerHTML += `<li>Nome: ${i.nome} | Cargo: ${i.cargo} | Salário: R$${i.salario}</li>`
            inclusos++
            soma += Number(i.salario)
        }
    }
    if (document.getElementById("listaFiltro").innerHTML == '' || document.getElementById("cargo").value == '') {
        document.getElementById("listaFiltro").innerHTML = `Não temos nenhum funcionário com este cargo.`
        return "Obrigado"
    }
    media = (soma / inclusos).toFixed(2)
    document.getElementById("cargo").value = ''
    document.getElementById("listaFiltro").innerHTML += `<li>A média salarial deste cargo é R$${media}</li>`
    // soma = 0
    // media = 0
    // inclusos = 0
}

function puxarSalarios() {
    document.getElementById("salarios").innerHTML = ''

    let salMin = Number(document.getElementById("salMin").value)
    let salMax = Number(document.getElementById("salMax").value)

    if (salMax == '' || salMin == '') {
        alert("Comparação inválida!")
        return "Obrigado"
    }
    for (const i of funcionarios2) {
        if ((Number(i.salario)) >= salMin && (Number(i.salario)) <= salMax) {
            document.getElementById("salarios").innerHTML += `<li>Nome: ${i.nome} | Cargo: ${i.cargo} | Salário: R$${i.salario}</li>`
        }
    }
    if (document.getElementById("salarios").innerHTML == '') {
        document.getElementById("salarios").innerHTML = `Não foi encontrado nenhum salário no intervalo informado.`
    }
}
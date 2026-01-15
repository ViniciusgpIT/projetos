var produto = prompt("Digite o produto desejado").toLowerCase()
alert(produto.replace("tomat","Tomate").replace("ceola","Cebola").replace("aroz","Arroz").replace("fejao","Feijão").replace("lingiça","Linguiça"))

var opniaoForte = prompt("Diga o que achou da receita:").toLowerCase().replaceAll(/bosta|droga|lixo|desgraça|porcaria/g, "******")
alert(opniaoForte)
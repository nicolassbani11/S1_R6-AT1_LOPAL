

let produtos = [];
let soma = 0;

for (let i = 0; i < 5; i++){
    let nome; 

    while (true) {
        nome = prompt("coloque nome do produto:");
       
        if (nome.trim() == "") {
            alert("Nome inválido!")
        }else {
            break; 
        }
    }

    let precoProduto;

    while (true) {
        precoProduto = Number(prompt("coloque preço do produto:"));
        if (isNaN(precoProduto)) {
            alert("Você não digitou um número!");
        } else {
            break;
        }
    }
    produtos [i] = {
        nomeProduto:nome,
        precoProduto:precoProduto 
    }
}

let mensagem = "====== Produtos ======\n\n";

for (let i = 0; i < produtos.length; i++) {
    mensagem += "Produto: " + produtos[i].nomeProduto + "\n" 
    mensagem += "Preço: " + produtos[i].precoProduto + "\n";
    mensagem += "-----------------------------\n";
    soma += produtos[i].precoProduto;
}
mensagem += "Total: " + soma.toFixed(2) + "\n";
alert(mensagem);
let person = [];

for (let i = 0; i < 1; i++) {
 let nome 

 while (true) {
    nome = prompt ("coloque o nome do personagem:")
   if (nome.trim() === "") {
    alert ("nome inválido")
   } else {
       break
   }
 }

 let obra
  while (true) {
    obra = prompt ("coloque o nome da obra:")
    if (obra.trim() === "") {
      alert ("obra inválida")
    } else {
      break
    }
  }

  let tipo 
  while (true) {
    tipo = prompt ("coloque o tipo da obra :")
    if (tipo.trim() === "") {
      alert ("tipo inválido")
    } else {
      break
    }
  }
  person[i] = {
    nomePerson: nome,
    obraPerson: obra,
    tipoPerson: tipo
  }
}

let mensagem = "Personagens cadastrados:\n\n";

for (let i = 0; i < person.length; i++) {
    mensagem += "nome: " + person[i].nomePerson + "\n";
    mensagem += "obra: " + person[i].obraPerson + "\n";
    mensagem += "tipo: " + person[i].tipoPerson + "\n\n";
}

alert (mensagem);
let numero = [];

for (let i = 0; i < 5; i++) {
    let numroDigitado
    
    while (true) {
        numrodigitando = Number(prompt(`coloque o ${i + 1}º número:`));
        if (isNaN(numrodigitando)) {
            alert ("coloque um numero válido");
        } else {
            break;
        }
    }

    numero[i] = {
        resultado: numrodigitando,
    }
}
let mensagem = "==== números digitados ====\n";

for (let i = 0; i < numero.length; i++) {
    mensagem += `${i + 1}º número: ${numero[i].resultado}\n`;
}

alert(mensagem);

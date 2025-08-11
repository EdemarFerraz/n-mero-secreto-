alert("Boas vindas ao jogo número secreto");
let numeroSecreto = parseInt(Math.random() * 100 +1);
console.log(numeroSecreto);
let chute;
let tentativas = 1;

//equanto o chute não for igual ao n.s.
while (chute != numeroSecreto) {
    chute = prompt('Escolha um número de 1 a 100');

    // Se o chute o for igual ao número secreto
    if (chute == numeroSecreto) {
        break;

    } else {
        if (chute > numeroSecreto) {
            alert(`o número secreto é menor que ${chute}`);
        } else {
            alert(`o número secreto é maior que ${chute}`);
        }
        // tentativas = tentativas + 1;
        tentativas++;
    }
}
let palavraTentiva = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`vc descobriu o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentiva}.`); 

//if (tentativas > 1){
//alert(`vc descobriu o número secreto ${numeroSecreto} com ${tentativas} tentativas.`);
//} else{
//    alert(`vc descobriu o número secreto ${numeroSecreto} com ${tentativas} tentativas.`);}

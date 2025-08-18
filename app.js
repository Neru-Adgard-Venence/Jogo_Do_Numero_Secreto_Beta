alert('Boas vindas ao jogo do numero secreto!');
let numeroMaximo = 10000;
let numeroSecreto = parseInt(Math.random () * numeroMaximo + 1);
console.log(numeroSecreto);
let chute;
let tentativas = 1;

// enquanto chute não for igual ao n.s.
while (chute != numeroSecreto) {
    chute = prompt(`Escolha um número entre 1 e ${numeroMaximo}`);
// Se chute for igual ao número secreto
    if (numeroSecreto == chute) {
        break;  
    } else {
        if (numeroSecreto > chute) {
            alert(`O numero secreto é maior que ${chute}`);
        } else {
            alert(`O numero secreto é menor que ${chute}`);
        }
        //tentativas = tentativas + 1
        tentativas++
    }
}
let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa' //alternativa if else
alert(`Isso ai! Você descobriu o numero secreto! ${numeroSecreto} com ${tentativas} ${palavraTentativa}.`);

//if(tentativas > 1) {
    //alert(`Isso ai! Você descobriu o numero secreto! ${numeroSecreto} com ${tentativas} tentativas.`);
//} else {
    //alert(`Isso ai! Você descobriu o numero secreto! ${numeroSecreto} com ${tentativas} tentativa.`);
//}



let soma = 0;
let contador = 0;

while(contador < 5){
    let num = parseFloat(prompt("Digite um número:"));
    soma += num;
    contador++;
}

alert("A média é: " + (soma / 5).toFixed(2));

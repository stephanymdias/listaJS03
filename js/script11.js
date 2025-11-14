let n = parseInt(prompt("Digite um número inteiro:"));
let soma = 0;
let i = 2;

while(i <= n){
    soma += i;
    i += 2;
}

alert("Soma dos pares até " + n + " é: " + soma);
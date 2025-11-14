let num = parseInt(prompt("Digite um número inteiro:"));
let fatorial = 1;
let i = 1;

while(i <= num){
    fatorial *= i;
    i++;
}

alert(num + "! = " + fatorial);
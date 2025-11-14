
let num = parseInt(prompt("Digite um número inteiro:"));
let i = 2;
let primo = true;

if(num < 2) primo = false;

while(i < num && primo){
    if(num % i === 0){
        primo = false;
    }
    i++;
}

alert(primo ? num + " é primo" : num + " não é primo");

let num = parseInt(prompt("Digite um número positivo:"));
let i = 1;
let divisores = "";

while(i <= num){
    if(num % i === 0){
        divisores += i + " ";
    }
    i++;
}

alert("Divisores: " + divisores);
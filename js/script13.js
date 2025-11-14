let num = prompt("Digite um número inteiro:");
let i = 0;
let digitos = "";

while(i < num.length){
    digitos += num[i] + " ";
    i++;
}

alert("Dígitos: " + digitos);

let num = parseInt(prompt("Digite um número:"));
let i = 1;
let tabuada = "";

while(i <= 10){
    tabuada += `${num} x ${i} = ${num * i}\n`;
    i++;
}

alert(tabuada);

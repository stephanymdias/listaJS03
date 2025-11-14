let limite = parseInt(prompt("Digite um número inteiro:"));
let a = 0, b = 1;
let fibonacci = "0 ";

while(b <= limite){
    fibonacci += b + " ";
    let temp = b;
    b = a + b;
    a = temp;
}

alert("Sequência Fibonacci: " + fibonacci);
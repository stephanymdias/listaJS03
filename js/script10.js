let a = 0, b = 1;
let count = 1;
let fib = "0 ";

while(count < 20){
    fib += b + " ";
    let temp = b;
    b = a + b;
    a = temp;
    count++;
}

alert("Primeiros 20 números Fibonacci: " + fib);
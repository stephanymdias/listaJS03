let somaIdade = 0;
let contador = 0;

while(contador < 5){
    let nome = prompt("Digite o nome da pessoa:");
    let idade = parseInt(prompt("Digite a idade de " + nome + ":"));
    somaIdade += idade;
    contador++;
}

alert("Média das idades: " + (somaIdade / 5).toFixed(2));
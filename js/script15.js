let somaIdade = 0;
let contador = 0;
let nome = prompt("Digite o nome da pessoa (ou 'fim' para encerrar):");

while(nome.toLowerCase() !== "fim"){
    let idade = parseInt(prompt("Digite a idade de " + nome + ":"));
    somaIdade += idade;
    contador++;
    nome = prompt("Digite o nome da pessoa (ou 'fim' para encerrar):");
}

if(contador > 0){
    alert("Média das idades: " + (somaIdade / contador).toFixed(2));
} else {
    alert("Nenhuma idade foi informada.");
}
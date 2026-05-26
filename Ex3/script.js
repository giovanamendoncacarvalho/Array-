let numeros = [];
let numeroProcurado
let contador
let i

for (i = 0; i < 10; i++){
    numeros [i] = Number (prompt ("Digite o "+ (i + 1) + "° número:"))
}

numeroProcurado = Number (prompt ("Digite um número para verificação de quantas vezes ele foi citado:"))

for (i = 0; i < 10; i++){
    if (numeros[i] === numeroProcurado) {
        i = i + 1;
    }
}
alert(`O número ${numeroProcurado} aparece ${i} vez(es) no vetor.`)

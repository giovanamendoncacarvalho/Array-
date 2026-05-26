let numeros = [];
let soma = 0


for (let i = 0; i < 10; i++){
    numeros [i] = Number (prompt ("Digite o "+ (i + 1) + "° número para soma de seus pares"))
}
for (let i = 0; i < 10; i++){
    if (numeros [i] % 2 === 0){
        soma = soma + numeros [i];
}
}
alert ("A soma dos númers pares é: " + soma)

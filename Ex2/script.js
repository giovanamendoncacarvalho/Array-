let numeros = []
let numeroAleatorio

for (let i = 0; i < 7; i++) {
    numeroAleatorio = Math.floor(Math.random() * 100);
    numeros.push(numeroAleatorio);
}
alert(`Os 7 números gerados aleatoriamente foram: ${numeros}.`);
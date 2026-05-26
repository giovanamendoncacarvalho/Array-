

let vetorOriginal = [];
let vetorSemDuplicados = [];


for (let i = 0; i < 10; i++) {
    let numero = parseInt(prompt(`Digite o ${i + 1}° número:`));
    
    vetorOriginal.push(numero); 
    
    if (!vetorSemDuplicados.includes(numero)) {
        vetorSemDuplicados.push(numero); 
    }
}


let textoOriginal = "";
for (let i = 0; i < vetorOriginal.length; i++) {
    textoOriginal = textoOriginal + vetorOriginal[i] + " ";
}


let textoSemDuplicados = "";
for (let i = 0; i < vetorSemDuplicados.length; i++) {
    textoSemDuplicados = textoSemDuplicados + vetorSemDuplicados[i] + " ";
}


alert(`Vetor Original: ${textoOriginal}`);
alert(`Vetor Sem Números Duplicados: ${textoSemDuplicados}`);
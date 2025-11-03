function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max-min + 1)) + min;
}

let minR=parseInt(prompt("Minimo: "));
let maxR=parseInt(prompt("Máximo: "));
alert("Aleatorio: " + numeroAleatorio(minR, maxR));
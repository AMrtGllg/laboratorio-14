function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max-min + 1)) + min;
}
function lanzarDado() {
    return numeroAleatorio(1, 6);
}
let dado1 = lanzarDado();
let dado2 = lanzarDado();
alert("Dado1: "+ dado1 + "  Dado2:" + dado2 + "  Suma: " + (dado1+dado2));
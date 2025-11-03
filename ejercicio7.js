function gradosARadianes(g){
    return (g * (Math.PI/180))
}
function radianesAGrados(r){
    return (r * (180/Math.PI));
}

let grados = parseFloat(prompt("Grados: "));

let rad = gradosARadianes(grados);
alert("Radianes: " + rad + "   Seno: " + Math.sin(rad) + "   Coseno: " + Math.cos(rad));

let radianes = parseFloat(prompt("Radianes: "));

let grad = radianesAGrados(radianes);
alert("Grados: " + grad + "   Seno: " + Math.sin(grad) + "   Coseno: " + Math.cos(grad));

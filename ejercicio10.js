let notas = prompt("Notas (separadas por coma):").split(",").map(Number);
let max = Math.max(...notas);
let norm = notas.map(n => (n/max).toFixed(2));
alert("Normalizadas: " + norm.join(", "));

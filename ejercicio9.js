let x1 = parseFloat(prompt("x1:")), y1 = parseFloat(prompt("y1:"));
let x2 = parseFloat(prompt("x2:")), y2 = parseFloat(prompt("y2:"));
function distancia(xa, ya, xb, yb) {
  return Math.sqrt(Math.pow(xa-xb,2)+Math.pow(ya-yb,2));
}
alert("Distancia entre puntos: " + distancia(x1,y1,x2,y2));
alert("Distancia de p1 al origen: " + distancia(x1,y1,0,0));
alert("Distancia de p2 al origen: " + distancia(x2,y2,0,0));

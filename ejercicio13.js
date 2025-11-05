class Figura {
  area() { return 0; }
  perimetro() { return 0; }
}
class Cuadrado extends Figura {
  constructor(lado) { super(); this.lado=lado; }
  area() { return this.lado*this.lado; }
  perimetro() { return this.lado*4; }
}
class Triangulo extends Figura {
  constructor(base, altura) { super(); this.base=base; this.altura=altura; }
  area() { return (this.base*this.altura)/2; }
  perimetro() { return this.base*3; }
}
let lado = parseFloat(prompt("Lado del cuadrado:"));
let c = new Cuadrado(lado);
alert("Área cuadrado: " + c.area() + " Perímetro: " + c.perimetro());

let base= parseFloat(prompt("Base del triángulo:"));
let alt= parseFloat(prompt("Altura del triángulo:"));
let t= new Triangulo(base, alt);
alert("Área triángulo: " + t.area());
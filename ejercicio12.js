class Producto{
  constructor(precio) {
    this._precio = Number(precio);
  }
  set precio(p) {
    this._precio = Number(p);
  }
  get precio() {
    return this._precio.toFixed(2);
  }
}

let p0 = prompt("Precio inicial:");
let prod = new Producto(p0);
alert("Precio formateado: " + prod.precio);

let p1 = prompt("Nuevo precio:");
prod.precio = p1;
alert("Precio actual: " + prod.precio);

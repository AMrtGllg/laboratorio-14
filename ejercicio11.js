class Producto {
  #nombre;
  #precio;
  #stock;

  constructor( nombre, precio, stock) {
    this.#nombre = nombre;
    this.#precio = (precio > 0) ? precio: 1;
    this.#stock  = (stock  >= 0) ? stock: 0;
  }

  get nombre() { return this.#nombre; }
  get precio() { return this.#precio; }
  get stock()  { return this.#stock;  }
  set precio(p) { if (p > 0) this.#precio= p; }
  set stock(s)  { if (s >= 0) this.#stock= s; }

  vender( cantidad) {
    if (cantidad <= this.#stock) {
      this.#stock = this.#stock -cantidad;
      return true;
    } else {
      return false;
    }
  }
}

let n = prompt("Nombre del producto: ");
let p = parseFloat(prompt("Precio: "));
let s = parseInt(prompt("Stock: "));
let prod = new Producto(n, p, s);

let c = parseInt(prompt("¿Cuántas unidades quieres vender? "));
let ok = prod.vender(c);
if (ok) {
  alert("Venta realizada. Stock actual: " + prod.stock);
} else {
  alert("No hay suficiente stock.");
}

let nuevoP = parseFloat(prompt("Nuevo precio (>0):"));
prod.precio = nuevoP;
alert("Precio actual: "+ prod.precio);

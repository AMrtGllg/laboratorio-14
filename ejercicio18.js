class Carrito {
  constructor() { this.productos=[]; }
  agregarProducto(p) { this.productos.push(p); }
  calcularTotal() {
    let total = 0;
    for(let p of this.productos) total+=p.precio;
    return total;
  }
  mostrarResumen() {
    let res = "";
    for(let p of this.productos) res += p.nombre+": "+p.precio+"\n";
    alert(res+"Total: "+this.calcularTotal());
  }
}
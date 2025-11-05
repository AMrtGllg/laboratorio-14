class Usuario {
  constructor(nombre,email) {this.nombre=nombre; this.email=email; }
  mostrarInfo() {return this.nombre+" "+this.email; }
}
class Cliente extends Usuario {
  constructor(nombre,email,nivel) {super(nombre,email); this.nivel=nivel; }
  mostrarInfo() {return super.mostrarInfo()+" Nivel:"+this.nivel; }
}
class Administrador extends Usuario {
  constructor(nombre,email) {super(nombre,email); this.permisos=["crear","editar","eliminar"]; }
  mostrarInfo() {return super.mostrarInfo()+" Permisos:"+this.permisos.join(","); }
}
let u1= new Cliente("Ana","ana@mail.com",3);
let u2= new Administrador("Luis","luis@mail.com");
alert(u1.mostrarInfo());
alert(u2.mostrarInfo());
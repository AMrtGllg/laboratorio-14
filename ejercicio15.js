class Usuario {
  constructor(nombre, email) { this.nombre = nombre; this.email = email; }
  mostrarInfo() { return this.nombre + " - " + this.email; }
}
class Cliente extends Usuario {
  constructor(nombre, email, nivel) { super(nombre, email); this.nivel = nivel; }
  mostrarInfo() { return super.mostrarInfo() + " (Nivel: " + this.nivel + ")"; }
}
class Administrador extends Usuario {
  constructor(nombre, email) { super(nombre, email); this.permisos = ["crear","editar","eliminar"]; }
  mostrarInfo() { return super.mostrarInfo() + " (Permisos: " + this.permisos.join(",") + ")"; }
}
let usuarios = [
  new Cliente("Sofía","sofia@mail.com",5),
  new Administrador("Marco","marco@mail.com"),
  new Usuario("Invitado","invitado@mail.com")
];
usuarios.forEach(function(u){
  alert(u.mostrarInfo());
});

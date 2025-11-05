class Empleado {
  constructor(nombre,sueldoBase) { this.nombre=nombre; this.sueldoBase=sueldoBase; }
  calcularSueldo(){ return this.sueldoBase; }
}
class Programador extends Empleado {
  constructor(nombre,sueldoBase,lenguaje) { super(nombre,sueldoBase); this.lenguaje=lenguaje; }
  calcularSueldo(){ return super.calcularSueldo()*1.1; }
}
class ProgramadorSenior extends Programador {
  calcularSueldo(){ return super.calcularSueldo()*1.25; }
}
let p1= new Programador("Diego", 3000, "JS");
let p2= new ProgramadorSenior("Marta", 3000, "JS");
alert("Programador: " + p1.calcularSueldo());
alert("Senior: " + p2.calcularSueldo());
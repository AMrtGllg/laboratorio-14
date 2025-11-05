class Cuenta {
  #saldo=0;
  depositar(monto) { this.#saldo+=monto; }
  retirar(monto) { if(monto<=this.#saldo) this.#saldo-=monto; }
  get saldo() { return this.#saldo; }
}
class CuentaAhorro extends Cuenta {
  retirar(monto) { if(monto<=this.saldo) super.retirar(monto); }
}
class CuentaCorriente extends Cuenta {
  retirar(monto) { if(monto<=this.saldo+100) super.retirar(monto); }
}
let ca = new CuentaAhorro(); ca.depositar(500); ca.retirar(200); alert("Ahorro: " + ca.saldo);
let cc = new CuentaCorriente(); cc.depositar(300); cc.retirar(380); alert("Corriente: " + cc.saldo);
class ContaBancaria {
  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(valor) {
    this.saldo = this.saldo + valor;
  }

  sacar(valor) {
    if (valor <= this.saldo) {
      this.saldo = this.saldo - valor;
    } else {
      console.log("Saldo insuficiente");
    }
  }
}

const conta = new ContaBancaria("Rafa", 100);
conta.depositar(50);
conta.sacar(300);
conta.sacar(30);
console.log(conta.saldo);
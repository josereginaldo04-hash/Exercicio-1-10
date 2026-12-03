class Ingresso {
  static totalDeIngressos = 0;

  constructor(evento) {
    Ingresso.totalDeIngressos++;
    this.evento = evento;
    this.numero = Ingresso.totalDeIngressos;
  }
}

const i1 = new Ingresso("Show");
const i2 = new Ingresso("Show");
console.log(i2.numero, Ingresso.totalDeIngressos);
class Retangulo {
  constructor(largura, altura) {
    this.largura = largura;
    this.altura = altura;
  }

  get area() {
    return this.largura * this.altura;
  }
}

const retangulo = new Retangulo(4, 3);
console.log(retangulo.area);
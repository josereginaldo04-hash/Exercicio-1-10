class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }
}

const p1 = new Produto("Teclado", 150);
const p2 = new Produto("Mouse", 80);
const p3 = new Produto("Monitor", 900);

console.log(p1.nome, p2.nome, p3.nome);
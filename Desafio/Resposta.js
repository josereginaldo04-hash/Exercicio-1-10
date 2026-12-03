/*
Prompt utilizado na IA:
"Desafio extra: carrinho de compras
Crie a classe Carrinho, que guarda produtos da classe Produto do item 1 junto com a
quantidade de cada um. Ela deve ter o método adicionar(produto, quantidade) e um get
total que devolve o valor da compra. Teste colocando 2 teclados e 1 monitor: o total precisa
dar 1200."
*/

class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }
}

class Carrinho {
  #itens = [];

  adicionar(produto, quantidade) {
    this.#itens.push({ produto, quantidade });
  }

  get total() {
    let soma = 0;
    for (const item of this.#itens) {
      soma = soma + item.produto.preco * item.quantidade;
    }
    return soma;
  }
}

const p1 = new Produto("Teclado", 150);
const p3 = new Produto("Monitor", 900);

const carrinho = new Carrinho();
carrinho.adicionar(p1, 2);
carrinho.adicionar(p3, 1);

console.log(carrinho.total);
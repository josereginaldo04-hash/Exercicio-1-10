class Funcionario {
  constructor(nome, salario) {
    this.nome = nome;
    this.salario = salario;
  }

  apresentar() {
    return "Sou " + this.nome;
  }
}

class Gerente extends Funcionario {
  constructor(nome, salario, equipe) {
    super(nome, salario);
    this.equipe = equipe;
  }

  tamanhoDaEquipe() {
    return this.equipe.length;
  }
}

const funcionario = new Funcionario("Lucas", 3000);
const gerente = new Gerente("Marta", 6000, ["Lucas", "Rafa"]);
console.log(funcionario.apresentar());
console.log(gerente.apresentar(), gerente.tamanhoDaEquipe());
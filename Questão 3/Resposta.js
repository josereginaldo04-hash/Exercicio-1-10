class Aluno {
  constructor(nome, notas) {
    this.nome = nome;
    this.notas = notas;
  }

  media() {
    let soma = 0;
    for (const nota of this.notas) {
      soma = soma + nota;
    }
    return soma / this.notas.length;
  }
}

const aluno = new Aluno("Bia", [8, 7, 9]);
console.log(aluno.nome + ": " + aluno.media());
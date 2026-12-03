class Usuario {
  #senha;

  constructor(login, senha) {
    this.login = login;
    this.#senha = senha;
  }

  confereSenha(senha) {
    return this.#senha === senha;
  }

  trocarSenha(senhaAtual, novaSenha) {
    if (this.#senha === senhaAtual) {
      this.#senha = novaSenha;
      return true;
    }
    return false;
  }
}

const usuario = new Usuario("joao", "abc123");
usuario.senha = "hackeado";
console.log(usuario.confereSenha("abc123"));
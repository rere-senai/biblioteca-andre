export class Usuario {
  constructor(identificador, nome, email) {
    if (new.target === Usuario) {
      throw new Error("Usuario é uma classe base e não deve ser instanciada diretamente.");
    }
    this.identificador = identificador;
    this.nome = nome;
    this.email = email;
  }

  exibirDados() {
    return `${this.nome} (${this.identificador}) - ${this.email}`;
  }
}

export class Exemplar {
  constructor(codigo, livro) {
    this.codigo = codigo;
    this.livro = livro;
    this.status = "Disponível";
  }

  emprestar() {
    if (this.status !== "Disponível") {
      throw new Error("Este exemplar não está disponível.");
    }
    this.status = "Emprestado";
  }

  devolver() {
    if (this.status !== "Emprestado") {
      throw new Error("Este exemplar não está emprestado.");
    }
    this.status = "Disponível";
  }
}

export class Livro {
  constructor(isbn, titulo, editora, genero) {
    this.isbn = isbn;
    this.titulo = titulo;
    this.editora = editora;
    this.genero = genero;
    this.exemplares = [];
  }

  adicionarExemplar(exemplar) {
    if (this.exemplares.some((item) => item.codigo === exemplar.codigo)) {
      throw new Error("Já existe um exemplar com esse código neste livro.");
    }
    this.exemplares.push(exemplar);
  }

  listarExemplares() {
    return [...this.exemplares];
  }
}

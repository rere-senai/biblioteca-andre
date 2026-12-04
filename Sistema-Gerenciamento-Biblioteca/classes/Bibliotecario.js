import { Usuario } from "./Usuario.js";

export class Bibliotecario extends Usuario {
  constructor(identificador, nome, email, registroFuncional) {
    super(identificador, nome, email);
    this.registroFuncional = registroFuncional;
  }

  cadastrarLivro(biblioteca, dadosLivro) {
    return biblioteca.cadastrarLivro(this.identificador, dadosLivro);
  }

  cadastrarExemplar(biblioteca, isbn, codigo) {
    return biblioteca.cadastrarExemplar(this.identificador, isbn, codigo);
  }

  consultarEmprestimos(biblioteca) {
    return biblioteca.consultarEmprestimosUsuarios(this.identificador);
  }
}

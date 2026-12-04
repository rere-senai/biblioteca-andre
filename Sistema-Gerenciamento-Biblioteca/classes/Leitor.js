import { Usuario } from "./Usuario.js";

export class Leitor extends Usuario {
  constructor(identificador, nome, email, matricula) {
    super(identificador, nome, email);
    this.matricula = matricula;
  }

  consultarHistorico(biblioteca) {
    return biblioteca.consultarHistoricoLeitor(this.identificador);
  }
}

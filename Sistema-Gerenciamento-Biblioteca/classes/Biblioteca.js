import { Bibliotecario } from "./Bibliotecario.js";
import { Leitor } from "./Leitor.js";
import { Livro } from "./Livro.js";
import { Exemplar } from "./Exemplar.js";
import { Emprestimo } from "./Emprestimo.js";

export class Biblioteca {
  constructor(nome) {
    this.nome = nome;
    this.livros = [];
    this.usuarios = [];
    this.emprestimos = [];
  }

  cadastrarUsuario(usuario) {
    if (!(usuario instanceof Leitor) && !(usuario instanceof Bibliotecario)) {
      throw new Error("Tipo de usuário inválido.");
    }
    if (this.usuarios.some((item) => item.identificador === usuario.identificador)) {
      throw new Error("Já existe um usuário com esse identificador.");
    }
    this.usuarios.push(usuario);
    return usuario;
  }

  cadastrarLivro(identificadorBibliotecario, dadosLivro) {
    this.#exigirBibliotecario(identificadorBibliotecario);
    if (this.livros.some((livro) => livro.isbn === dadosLivro.isbn)) {
      throw new Error("Já existe um livro com esse ISBN.");
    }
    const livro = new Livro(
      dadosLivro.isbn,
      dadosLivro.titulo,
      dadosLivro.editora,
      dadosLivro.genero
    );
    this.livros.push(livro);
    return livro;
  }

  cadastrarExemplar(identificadorBibliotecario, isbn, codigo) {
    this.#exigirBibliotecario(identificadorBibliotecario);
    const livro = this.#buscarLivro(isbn);
    if (this.#buscarExemplar(codigo, false)) {
      throw new Error("Já existe um exemplar com esse código.");
    }
    const exemplar = new Exemplar(codigo, livro);
    livro.adicionarExemplar(exemplar);
    return exemplar;
  }

  realizarEmprestimo(identificadorLeitor, codigoExemplar, diasPrazo = 14) {
    const leitor = this.#buscarUsuario(identificadorLeitor);
    if (!(leitor instanceof Leitor)) {
      throw new Error("Apenas leitores podem solicitar empréstimos.");
    }
    const exemplar = this.#buscarExemplar(codigoExemplar);
    exemplar.emprestar();
    const emprestimo = new Emprestimo(leitor, exemplar, diasPrazo);
    this.emprestimos.push(emprestimo);
    return emprestimo;
  }

  devolverExemplar(identificadorLeitor, codigoExemplar) {
    const emprestimo = this.#buscarEmprestimoAtivo(identificadorLeitor, codigoExemplar);
    emprestimo.exemplar.devolver();
    emprestimo.finalizar();
    return emprestimo;
  }

  renovarEmprestimo(identificadorLeitor, codigoExemplar, diasAdicionais = 7) {
    const emprestimo = this.#buscarEmprestimoAtivo(identificadorLeitor, codigoExemplar);
    return emprestimo.renovar(diasAdicionais);
  }

  consultarHistoricoLeitor(identificadorLeitor) {
    const leitor = this.#buscarUsuario(identificadorLeitor);
    if (!(leitor instanceof Leitor)) {
      throw new Error("O identificador informado não pertence a um leitor.");
    }
    return this.emprestimos.filter(
      (emprestimo) => emprestimo.leitor.identificador === identificadorLeitor
    );
  }

  consultarEmprestimosUsuarios(identificadorBibliotecario) {
    this.#exigirBibliotecario(identificadorBibliotecario);
    return [...this.emprestimos];
  }

  listarLivros() {
    return [...this.livros];
  }

  #exigirBibliotecario(identificador) {
    const usuario = this.#buscarUsuario(identificador);
    if (!(usuario instanceof Bibliotecario)) {
      throw new Error("Operação permitida somente a bibliotecários.");
    }
  }

  #buscarUsuario(identificador) {
    const usuario = this.usuarios.find((item) => item.identificador === identificador);
    if (!usuario) throw new Error("Usuário não encontrado.");
    return usuario;
  }

  #buscarLivro(isbn) {
    const livro = this.livros.find((item) => item.isbn === isbn);
    if (!livro) throw new Error("Livro não encontrado.");
    return livro;
  }

  #buscarExemplar(codigo, exigirExistencia = true) {
    for (const livro of this.livros) {
      const exemplar = livro.exemplares.find((item) => item.codigo === codigo);
      if (exemplar) return exemplar;
    }
    if (exigirExistencia) throw new Error("Exemplar não encontrado.");
    return null;
  }

  #buscarEmprestimoAtivo(identificadorLeitor, codigoExemplar) {
    const emprestimo = this.emprestimos.find(
      (item) =>
        item.leitor.identificador === identificadorLeitor &&
        item.exemplar.codigo === codigoExemplar &&
        item.status === "Ativo"
    );
    if (!emprestimo) throw new Error("Empréstimo ativo não encontrado para este leitor.");
    return emprestimo;
  }
}

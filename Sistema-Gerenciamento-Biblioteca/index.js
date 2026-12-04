import { Biblioteca } from "./classes/Biblioteca.js";
import { Leitor } from "./classes/Leitor.js";
import { Bibliotecario } from "./classes/Bibliotecario.js";

const biblioteca = new Biblioteca("Biblioteca Escolar");

const bibliotecario = new Bibliotecario(
  "BIB001",
  "Mariana Souza",
  "mariana@escola.com",
  "REG2026"
);
const leitor = new Leitor(
  "LEI001",
  "Pietro Trevisani",
  "pietro@escola.com",
  "MAT2026"
);

biblioteca.cadastrarUsuario(bibliotecario);
biblioteca.cadastrarUsuario(leitor);

bibliotecario.cadastrarLivro(biblioteca, {
  isbn: "9788535902778",
  titulo: "O Pequeno Príncipe",
  editora: "Companhia das Letras",
  genero: "Literatura"
});

bibliotecario.cadastrarExemplar(biblioteca, "9788535902778", "EX001");
bibliotecario.cadastrarExemplar(biblioteca, "9788535902778", "EX002");

console.log("=== SISTEMA DE GERENCIAMENTO DE BIBLIOTECA ===");
console.log("Livros cadastrados:", biblioteca.listarLivros().length);

const emprestimo = biblioteca.realizarEmprestimo("LEI001", "EX001");
console.log("Empréstimo realizado:", emprestimo.exemplar.livro.titulo);
console.log("Status do exemplar:", emprestimo.exemplar.status);

biblioteca.renovarEmprestimo("LEI001", "EX001", 7);
console.log(
  "Nova data prevista:",
  emprestimo.dataPrevistaDevolucao.toLocaleDateString("pt-BR")
);

console.log("Histórico do leitor:", leitor.consultarHistorico(biblioteca));

biblioteca.devolverExemplar("LEI001", "EX001");
console.log("Status após devolução:", emprestimo.exemplar.status);

console.log(
  "Total de empréstimos consultados pelo bibliotecário:",
  bibliotecario.consultarEmprestimos(biblioteca).length
);

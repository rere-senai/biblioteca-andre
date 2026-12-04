export class Emprestimo {
  constructor(leitor, exemplar, diasPrazo = 14) {
    this.leitor = leitor;
    this.exemplar = exemplar;
    this.dataEmprestimo = new Date();
    this.dataPrevistaDevolucao = new Date(this.dataEmprestimo);
    this.dataPrevistaDevolucao.setDate(
      this.dataPrevistaDevolucao.getDate() + diasPrazo
    );
    this.dataDevolucao = null;
    this.status = "Ativo";
  }

  renovar(diasAdicionais = 7) {
    if (this.status !== "Ativo") {
      throw new Error("Somente empréstimos ativos podem ser renovados.");
    }
    if (!Number.isInteger(diasAdicionais) || diasAdicionais <= 0) {
      throw new Error("Informe uma quantidade de dias válida.");
    }
    this.dataPrevistaDevolucao.setDate(
      this.dataPrevistaDevolucao.getDate() + diasAdicionais
    );
    return this.dataPrevistaDevolucao;
  }

  finalizar() {
    if (this.status !== "Ativo") {
      throw new Error("Este empréstimo já foi finalizado.");
    }
    this.dataDevolucao = new Date();
    this.status = "Devolvido";
  }
}

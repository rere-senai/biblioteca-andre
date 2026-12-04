# Sistema de Gerenciamento de Biblioteca

Projeto desenvolvido em JavaScript com Programação Orientada a Objetos (POO).

## Funcionalidades
- Cadastro de livros com ISBN, título, editora e gênero.
- Cadastro de vários exemplares para cada livro.
- Cadastro de leitores e bibliotecários.
- Herança a partir da classe `Usuario`.
- Empréstimo de exemplares disponíveis.
- Atualização automática do status do exemplar.
- Devolução e renovação de empréstimos.
- Consulta do histórico de empréstimos do leitor.
- Consulta geral dos empréstimos pelo bibliotecário.

## Estrutura
```text
Sistema-Gerenciamento-Biblioteca/
├── classes/
│   ├── Usuario.js
│   ├── Leitor.js
│   ├── Bibliotecario.js
│   ├── Livro.js
│   ├── Exemplar.js
│   ├── Emprestimo.js
│   └── Biblioteca.js
├── index.html
├── styles.css
├── index.js
├── package.json
└── README.md
```

## Como executar
1. Abra a pasta no Visual Studio Code.
2. Abra o terminal integrado.
3. Verifique se o Node.js está instalado: `node -v`.
4. Execute: `npm start`.

O arquivo `index.js` apresenta um exemplo de cadastro, empréstimo, renovação, consulta de histórico e devolução.

## Conceitos de POO utilizados
- **Classes e objetos:** representam os elementos do sistema.
- **Encapsulamento:** métodos internos da classe `Biblioteca` protegem operações de busca e validação.
- **Herança:** `Leitor` e `Bibliotecario` herdam de `Usuario`.
- **Associação:** empréstimos relacionam leitores e exemplares.

## Interface HTML e CSS
Abra o arquivo `index.html` no navegador para visualizar o painel da biblioteca.
A interface é uma prévia visual em HTML e CSS; os formulários e botões ainda não estão
conectados às classes JavaScript. Essa integração pode ser feita em uma próxima etapa.

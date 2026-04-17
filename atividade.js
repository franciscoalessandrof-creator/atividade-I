const projetos = [
  {
    nome: "Site Pessoal",
    descricao: "Projeto desenvolvido com HTML e CSS para praticar a criação de páginas web.",
    link: "#"
  },
  {
    nome: "Calculadora Simples",
    descricao: "Aplicação feita com JavaScript para treinar lógica de programação.",
    link: "#"
  },
  {
    nome: "Lista de Tarefas",
    descricao: "Projeto interativo que permite adicionar e remover tarefas.",
    link: "#"
  }
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const div = document.createElement("div");
  div.classList.add("projeto");

  div.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
    <a href="${projeto.link}" target="_blank">Ver projeto</a>
  `;

  lista.appendChild(div);
});
let cardContainer = document.querySelector(".card-container");
let inputBusca = document.querySelector("#input-busca"); // Adiciona o seletor para o input
let dados = [];

async function iniciarBusca() {
  // Se os dados ainda não foram carregados, busca do JSON
  if (dados.length === 0) {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
  }

  let termoDeBusca = inputBusca.value.toLowerCase();

  let dadosFiltrados = dados.filter((dado) => {
    return dado.nome.toLowerCase().includes(termoDeBusca);
  });

  renderizarCards(dadosFiltrados);
}
function renderizarCards(dados) {
  cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
  for (let dado of dados) {
    let article = document.createElement("article");
    article.classList.add("card");
    article.innerHTML = `
      <h2>${dado.nome}</h2>
      <p>${dado.ano}</p>
      <p>${dado.descricao}</p>
      <a href="${dado.link}" target="_blank">Saiba mais</a>
    `;
    cardContainer.appendChild(article);
  }
}

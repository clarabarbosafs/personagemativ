async function buscarPersonagem() {
  const id = Math.floor(Math.random() * 826) + 1;

  const resposta = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  const data = await resposta.json();

  document.getElementById("card").innerHTML = `
    <img src="${data.image}" />
    <h2>${data.name}</h2>
    <p>Status: ${data.status}</p>
    <p>Espécie: ${data.species}</p>
  `;
}
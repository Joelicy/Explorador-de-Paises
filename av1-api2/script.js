document.querySelector(".clear-button").addEventListener("click", function() {
  document.querySelector("#myInput").value = ""; // Limpa o input
});

function exibirDadosPais(infoPais){
  document.getElementById('country-flag').src = infoPais.flags.png
  document.getElementById('country-name').textContent = infoPais.name.common
  let capital = document.getElementById('country-capital').textContent = infoPais.capital[0]
  let regiao = document.getElementById('country-regiao').textContent = infoPais.region
  let populacao = document.getElementById('country-populacao').textContent = infoPais.population

  document.getElementById('country-capital').innerHTML = `<p>Capital: ${capital}</p>`;
  document.getElementById('country-regiao').innerHTML = `<p>Região: ${regiao}</p>`;
  document.getElementById('country-populacao').innerHTML = `<p>População: ${populacao}</p>`;
}

async function obterPais(pais){
  const url = `https://restcountries.com/v3.1/name/${pais}`
  const response = await fetch(url)
  const data = await response.json()
  return data[0]
}

document.getElementById('myInput').addEventListener('keydown', async (evento)=>{
  if (evento.key == 'Enter'){
     const infoPais = await obterPais(evento.target.value)
     exibirDadosPais(infoPais)
  }
})

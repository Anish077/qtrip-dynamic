import config from "../conf/index.js";

async function init() {
  //Fetches list of all cities along with their images and description
  let cities = await fetchCities();
  console.log('>>',cities);

  //Updates the DOM with the cities
  cities.forEach((key) => {
    addCityToDOM(key.id, key.city, key.description, key.image);
  });

}

//Implementation of fetch call
async function fetchCities() {
  try {
    const result = await fetch(`${config.backendEndpoint}/cities`);
    const data = await result.json();
    return data;
  } catch (e) {
    return null;
  }
}

//Implementation of DOM manipulation to add cities
function addCityToDOM(id, city, description, image) {
  const container = document.getElementById('data');
  const cityCard = document.createElement('div');
  cityCard.className = 'col-6 col-lg-3 mb-4';

  cityCard.innerHTML = `
    <a href="pages/adventures/?city=${id}" id="${id}">
      <div class="tile">
        <div class="tile-text text-center">
          <h5>${city}</h5>
          <p>${description}</p>
        </div>
        <img class="img-responsive" src="${image}" />
      </div>
    </a>
  `;
  container.appendChild(cityCard);
}


export { init, fetchCities, addCityToDOM };

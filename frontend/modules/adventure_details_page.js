import config from "../conf/index.js";

import { fetchAdventures } from "./adventures_page.js";

//Implementation to extract adventure ID from query params
function getAdventureIdFromURL(search) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Get the Adventure Id from the URL
  return new URLSearchParams(search).get('adventure')


  // Place holder for functionality to work in the Stubs
}
//Implementation of fetch call with a paramterized input based on adventure ID
async function fetchAdventureDetails(adventureId) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Fetch the details of the adventure by making an API call
  try{
    const res = await fetch(config.backendEndpoint +`/adventures/detail?adventure=${adventureId}`);
    const data =await res.json()
    return data
  }catch (e){
    return null;
  }
}

//Implementation of DOM manipulation to add adventure details to DOM
function addAdventureDetailsToDOM(adventure) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the details of the adventure to the HTML DOM
  document.getElementById('adventure-name').textContent=adventure.name;
  document.getElementById('adventure-subtitle').textContent=adventure.subtitle;
  document.getElementById('adventure-content').textContent=adventure.content;
  adventure.images.forEach(imageSrc => {
    const img = document.createElement('img');
    img.setAttribute('src',imageSrc);
    img.setAttribute('class', 'activity-card-image');
    document.getElementById('photo-gallery').append(img)
  })

}

//Implementation of bootstrap gallery component
function addBootstrapPhotoGallery(images) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the bootstrap carousel to show the Adventure images
  document.getElementById('photo-gallery').innerHTML=`
  <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
  <div id="carouselIndicator" class="carousel-indicators">
    
  </div>
  <div id="carouselInner" class="carousel-inner">
    
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>`

images.forEach((imageSrc, i) => {
  let btn = document.createElement('button')
  btn.setAttribute('type','button');
  btn.setAttribute('data-bs-target','#carouselExampleIndicators');
  btn.setAttribute('data-bs-slide-to',i);
  if (i===0) {
    btn.className = 'active';
  }
  document.getElementById('carouselIndicator').append(btn);
  let item = document.createElement('div')
  item.className = 'carousel-item';
  if (i===0) {
    item.className += ' active';
  }
  item.innerHTML = `<img src="${imageSrc}" class="activity-card-image pb-3 pb-md-0" alt="...">`
  document.getElementById('carouselInner').append(item);
})

}

//Implementation of conditional rendering of DOM based on availability
function conditionalRenderingOfReservationPanel(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If the adventure is already reserved, display the sold-out message.
  if(adventure.available){
    document.getElementById('reservation-panel-sold-out').style.display='none';
    document.getElementById('reservation-panel-available').style.display='block';
    document.getElementById('reservation-person-cost').textContent = adventure.costPerHead;
  }
  else{
    document.getElementById('reservation-panel-sold-out').style.display='block';
    document.getElementById('reservation-panel-available').style.display='none';
  }

}

//Implementation of reservation cost calculation based on persons
function calculateReservationCostAndUpdateDOM(adventure, persons) {
  // TODO: MODULE_RESERVATIONS
  // 1. Calculate the cost based on number of persons and update the reservation-cost field
  document.getElementById('reservation-cost').textContent = adventure.costPerHead * persons;
}

//Implementation of reservation form submission
function captureFormSubmit(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. Capture the query details and make a POST API call using fetch() to make the reservation
  // 2. If the reservation is successful, show an alert with "Success!" and refresh the page. If the reservation fails, just show an alert with "Failed!".
  document.getElementById('myForm').addEventListener('submit', (e) => {
    e.preventDefault()
    let payload={
      adventure:adventure.id,
      name: e.target.elements.name.value,
      person: e.target.elements.person.value,
      date: e.target.elements.date.value
    }
    fetch(config.backendEndpoint + "/reservations/new", {
      method : 'POST',
      body: JSON.stringify(payload),
      headers: {
        'Content-type': 'application/json'
      }
    })
    .then(res => {
      console.log(res)
    })
    .catch(e => {
      console.log(e)
    })
            
})
}

//Implementation of success banner after reservation
function showBannerIfAlreadyReserved(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If user has already reserved this adventure, show the reserved-banner, else don't
    if (adventure.reserved) {
      document.getElementById("reserved-banner").style.display = "block";
    } else {
      document.getElementById("reserved-banner").style.display = "none";
    }
  }
export {
  getAdventureIdFromURL,
  fetchAdventureDetails,
  addAdventureDetailsToDOM,
  addBootstrapPhotoGallery,
  conditionalRenderingOfReservationPanel,
  captureFormSubmit,
  calculateReservationCostAndUpdateDOM,
  showBannerIfAlreadyReserved,
};

import config from "../conf/index.js";
import { fetchAdventures } from "./adventures_page.js";

//Implementation of fetch call to fetch all reservations
async function fetchReservations() {
  // TODO: MODULE_RESERVATIONS
  // 1. Fetch Reservations by invoking the REST API and return them

  try {
    const res = await fetch(config.backendEndpoint +'/reservations')
    const data = await res.json()
    return data;
    
  } catch (error) {
    return null;
  }
}

//Function to add reservations to the table. Also; in case of no reservations, display the no-reservation-banner, else hide it.
function addReservationToTable(reservations) {
  // TODO: MODULE_RESERVATIONS
  // 1. Add the Reservations to the HTML DOM so that they show up in the table

  //Conditionally render the no-reservation-banner and reservation-table-parent
  if(reservations?.length){
    document.getElementById('no-reservation-banner').style.display='none';
    document.getElementById('reservation-table-parent').style.display='block';
    const reservationTable = document.getElementById('reservation-table');
    reservations?.forEach(reservation => {
      let row = document.createElement('tr')
      row.setAttribute('id',reservation.id)
    
      row.innerHTML = `<a href="../detail/?adventure=${reservation.adventure}">${reservation.id}</a></td>
        <td>${reservation.name}</td>
        <td>${reservation.adventureName}</td>
        <td>${reservation.person}</td>
        <td>${new Date(reservation.date).toLocaleDateString('en-IN')}</td>
        <td>${reservation.price}</td>
        <td>${new Date(reservation.time).toLocaleString('en-IN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}, ${new Date(reservation.time).toLocaleString('en-IN', {
          hour: 'numeric',
          minute: 'numeric',
          second: 'numeric',
          hour12: true
        })}</td>
        <td>
          <a id="${reservation.id}" href="../detail/?adventure=${reservation.adventure}">
            <div class="reservation-visit-button">Visit Adventure</div>
          </a>
        </td>
      `;
      
      reservationTable.appendChild(row);
    });    
  }else{
    document.getElementById('reservation-table-parent').style.display='none';
    document.getElementById('no-reservation-banner').style.display='block';
  }   

}
export { fetchReservations, addReservationToTable };
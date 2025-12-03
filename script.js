const drawer = document.getElementById('drawer');
const hamb = document.getElementById('hamb');
const profileBtn = document.getElementById('profileBtn');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalContent = document.getElementById('modalContent');
const driveToggle = document.getElementById('driveToggle');
const knob = document.getElementById('knob');
let drivingOn = false;

// Drawer
hamb.addEventListener('click', ()=> drawer.classList.add('open'));
document.addEventListener('click', (e)=>{ if(e.target.classList.contains('hamb-close')) drawer.classList.remove('open') });

// Profile Popup
profileBtn.addEventListener('click', ()=> showProfilePopup());

// Driving Mode
driveToggle.addEventListener('click', ()=>{
  drivingOn = !drivingOn;
  knob.classList.toggle('on', drivingOn);
  alert(drivingOn ? 'Driving mode enabled' : 'Driving mode disabled');
});

function openModal(html){
  modalContent.innerHTML = html;
  modalBackdrop.style.display = 'flex';
}
function closeModal(){
  modalBackdrop.style.display = 'none';
  modalContent.innerHTML = '';
}
modalBackdrop.addEventListener('click',(e)=>{ if(e.target === modalBackdrop) closeModal(); });

// Fuel Request
document.getElementById('reqFuel').addEventListener('click', ()=>{
  openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center">
        <h3>Request Fuel</h3>
        <button onclick="closeModal()">✕</button>
      </div>
      <div class='form-row'><label>Fuel Type</label>
        <select class='input' id='fuelType'>
          <option>Petrol</option><option>Diesel</option><option>CNG</option>
        </select>
      </div>
      <div class='form-row'><label>Quantity (Liters)</label>
        <input id='fuelQty' class='input' type='number' value='20'>
      </div>
      <div class='form-row'><label>Delivery Location</label>
        <input id='fuelLoc' class='input' value='Getting your location...' disabled>
      </div>
      <div class='form-row'><label>Phone Number</label>
        <input id='fuelPhone' class='input' value='+1 234 567 8900'>
      </div>
      <div style='margin-top:8px'>
        <button class='btn-primary' onclick='submitFuel()'>Request Fuel Delivery</button>
      </div>
  `);

  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(pos=>{
      document.getElementById('fuelLoc').value =
        pos.coords.latitude.toFixed(5)+', '+pos.coords.longitude.toFixed(5)
    });
  }
});

window.submitFuel = function(){
  const t=document.getElementById('fuelType').value;
  const q=document.getElementById('fuelQty').value;
  const loc=document.getElementById('fuelLoc').value;
  const ph=document.getElementById('fuelPhone').value;
  alert(`Fuel requested: ${t} - ${q}L\nLocation: ${loc}\nPhone: ${ph}`);
  closeModal();
};

// Ambulance
document.getElementById('ambulanceBtn').addEventListener('click', ()=>{
  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center">
      <h3 style='color:red'>Emergency Ambulance</h3>
      <button onclick="closeModal()">✕</button>
    </div>
    <div class='form-row'><label>Emergency Type</label>
      <select class='input' id='emType'>
        <option>Accident</option><option>Medical</option><option>Other</option>
      </select>
    </div>
    <div class='form-row'><label>Location</label>
      <input id='emLoc' class='input' value='Detecting...' disabled>
    </div>
    <div class='form-row'><label>Contact Number</label>
      <input id='emPhone' class='input' value='+1 234 567 8900'>
    </div>
    <button class='btn-danger' onclick='submitAmb()'>Request Emergency Ambulance</button>
  `);

  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(p=>{
      document.getElementById('emLoc').value =
        p.coords.latitude.toFixed(5)+', '+p.coords.longitude.toFixed(5)
    });
  }
});
window.submitAmb = function(){
  alert('Emergency ambulance requested.');
  closeModal();
};

// Mechanic
document.getElementById('mechanicBtn').addEventListener('click', ()=>{
  openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center">
        <h3>Request Mechanic</h3>
        <button onclick="closeModal()">✕</button>
      </div>
      <div class='form-row'><label>Vehicle Type</label>
        <select class='input' id='vtype'>
          <option>Car</option><option>Bike</option><option>Truck</option>
        </select>
      </div>
      <div class='form-row'><label>Issue</label>
        <textarea id='issue' class='input' style='height:80px'></textarea>
      </div>
      <div class='form-row'><label>Location</label>
        <input id='mechLoc' class='input' value='Detecting...' disabled>
      </div>
      <button class='btn-primary' onclick='submitMech()'>Request Mechanic</button>
  `);

  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(p=>{
      document.getElementById('mechLoc').value =
        p.coords.latitude.toFixed(5)+', '+p.coords.longitude.toFixed(5)
    });
  }
});
window.submitMech = function(){
  alert('Mechanic requested.');
  closeModal();
};

// Live Tracking
document.getElementById('liveTrackingBtn').addEventListener('click', ()=>{
  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center">
      <h3>Live Tracking</h3><button onclick="closeModal()">✕</button>
    </div>
    <div id='map' style='height:220px;border-radius:10px;margin-top:8px'></div>
    <div id='fleetList'></div>
  `);

  setTimeout(initMap, 100);
});

const fleet = [
  {id:'AMB001',lat:40.7128,lng:-74.0060,status:'Active'},
  {id:'FT002',lat:40.7078,lng:-74.0160,status:'En Route'},
  {id:'MEC003',lat:40.7228,lng:-74.0010,status:'Offline'}
];

function initMap(){
  const map = L.map('map').setView([40.7128, -74.0060], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(map);
  fleet.forEach(f=> L.marker([f.lat,f.lng]).addTo(map).bindPopup(f.id));
}

function showProfilePopup(){
  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div><strong>John Doe</strong><div style='font-size:13px;color:gray'>john.doe@example.com</div></div>
      <button onclick='closeModal()'>✕</button>
    </div>
  `);
}

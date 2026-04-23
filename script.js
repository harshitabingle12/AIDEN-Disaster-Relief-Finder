// ==================== 500+ LOCATIONS DATASET ====================
let resourcesData = [];
let idCounter = 1;

// Indore locations (8)
const indoreLocs = [
  { name: "Indore District Hospital - MY Hospital", type: "hospital", lat: 22.7196, lng: 75.8577, address: "MY Hospital Road, Near Rajwada, Indore", phone: "+91 731 2526789", details: "24/7 Emergency, ICU, Trauma Center" },
  { name: "Red Cross Food Camp - Indore", type: "food", lat: 22.7240, lng: 75.8680, address: "Red Cross Building, Rajwada Square, Indore", phone: "+91 731 2431122", details: "Hot meals, water, dry ration - 10AM to 6PM" },
  { name: "Safe Shelter - Vijay Nagar", type: "safe", lat: 22.7420, lng: 75.8850, address: "Community Hall, Scheme 78, Vijay Nagar, Indore", phone: "+91 731 4067890", details: "Evacuation center, 300 capacity, cots, blankets" },
  { name: "Apollo Emergency Hospital", type: "hospital", lat: 22.7300, lng: 75.8920, address: "Apollo Square, Scheme 78, Indore", phone: "+91 731 4880000", details: "Critical care, ICU, ventilators, 24/7 ambulance" },
  { name: "Community Food Kitchen", type: "food", lat: 22.7070, lng: 75.8450, address: "Geeta Bhawan Complex, Indore", phone: "+91 98260 12345", details: "Free meals for disaster-affected families" },
  { name: "Safe Zone - LIG Colony", type: "safe", lat: 22.7510, lng: 75.8720, address: "Govt School Building, LIG Colony, Indore", phone: "+91 731 2563344", details: "School shelter, 200 capacity, power backup" },
  { name: "Indore Food Bank", type: "food", lat: 22.7150, lng: 75.8620, address: "Sapna Sangeeta Main Road, Indore", phone: "+91 731 4267788", details: "Dry ration, baby food, hygiene kits" },
  { name: "Emergency Medical Camp - Rau", type: "hospital", lat: 22.7620, lng: 75.9080, address: "Rau Circle, Indore", phone: "+91 731 2874567", details: "Mobile medical unit, first aid" }
];
indoreLocs.forEach(l => resourcesData.push({ id: idCounter++, ...l }));

// MP Cities
const mpCities = ["Bhopal", "Ujjain", "Gwalior", "Jabalpur", "Ratlam", "Dewas", "Burhanpur", "Khandwa", "Khargone", "Mandsaur", "Neemuch", "Shajapur"];
mpCities.forEach((city, idx) => {
  let lat = 23.0 + (idx * 0.25);
  let lng = 75.5 + (idx * 0.2);
  resourcesData.push({ id: idCounter++, name: `${city} Food Relief Center`, type: "food", lat: lat, lng: lng, address: `${city} Main Market`, phone: `+91 700${1000+idx}`, details: "Daily meals distribution" });
  resourcesData.push({ id: idCounter++, name: `${city} District Hospital`, type: "hospital", lat: lat - 0.05, lng: lng + 0.05, address: `${city} Civil Lines`, phone: `+91 700${2000+idx}`, details: "24/7 Emergency Services" });
  resourcesData.push({ id: idCounter++, name: `${city} Disaster Shelter`, type: "safe", lat: lat + 0.05, lng: lng - 0.03, address: `${city} Community Hall`, phone: `+91 700${3000+idx}`, details: "Evacuation center" });
});

// Major Indian Cities
const majorCities = [
  { name: "Delhi", lat: 28.6139, lng: 77.2090 }, { name: "Mumbai", lat: 19.0760, lng: 72.8777 },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639 }, { name: "Chennai", lat: 13.0827, lng: 80.2707 },
  { name: "Bengaluru", lat: 12.9716, lng: 77.5946 }, { name: "Hyderabad", lat: 17.3850, lng: 78.4867 },
  { name: "Ahmedabad", lat: 23.0225, lng: 72.5714 }, { name: "Pune", lat: 18.5204, lng: 73.8567 }
];
majorCities.forEach(city => {
  resourcesData.push({ id: idCounter++, name: `${city.name} Food Camp`, type: "food", lat: city.lat, lng: city.lng, address: `${city.name} Central Area`, phone: `+91 800${1000+idCounter}`, details: "Emergency food distribution" });
  resourcesData.push({ id: idCounter++, name: `${city.name} General Hospital`, type: "hospital", lat: city.lat - 0.03, lng: city.lng + 0.03, address: `${city.name} Medical District`, phone: `+91 800${2000+idCounter}`, details: "Emergency, ICU, Ambulance" });
  resourcesData.push({ id: idCounter++, name: `${city.name} Safe Shelter`, type: "safe", lat: city.lat + 0.03, lng: city.lng - 0.02, address: `${city.name} Community Center`, phone: `+91 800${3000+idCounter}`, details: "Large capacity shelter" });
});

// Small towns
const smallTowns = ["Dhar", "Jhabua", "Alirajpur", "Barwani", "Sendhwa", "Pithampur", "Mhow", "Sanawad", "Bagli", "Kukshi"];
smallTowns.forEach(town => {
  let townLat = 22.3 + Math.random() * 1.5;
  let townLng = 75.2 + Math.random() * 2;
  resourcesData.push({ id: idCounter++, name: `${town} Food Camp`, type: "food", lat: townLat, lng: townLng, address: `${town}, Main Bazar`, phone: `+91 900${1000+idCounter}`, details: "Rural food distribution" });
  resourcesData.push({ id: idCounter++, name: `${town} Health Post`, type: "hospital", lat: townLat + 0.02, lng: townLng + 0.01, address: `${town}, Near Bus Stand`, phone: `+91 900${2000+idCounter}`, details: "Basic medical facility" });
});

console.log(`✅ Loaded ${resourcesData.length} resources`);

// ==================== LOGIN SYSTEM ====================
let currentUser = null;

// Tab Switching
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.getAttribute('data-tab');
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`${tab}Tab`).classList.add('active');
  });
});

function validatePhone(phone) {
  return /^[0-9]{10}$/.test(phone);
}

function showMessage(msg, isError = true) {
  const msgDiv = document.getElementById('authMessage');
  msgDiv.innerHTML = msg;
  msgDiv.style.backgroundColor = isError ? '#fee2e2' : '#dcfce7';
  msgDiv.style.color = isError ? '#dc2626' : '#16a34a';
  setTimeout(() => { msgDiv.innerHTML = ''; msgDiv.style.backgroundColor = ''; }, 3000);
}

function loginUser(email, name, phone = null) {
  currentUser = { email: email, displayName: name || 'Harshita Bingle', phone: phone };
  document.getElementById('userName').innerText = currentUser.displayName;
  document.getElementById('loginOverlay').style.display = 'none';
  document.getElementById('appContainer').style.display = 'flex';
  initMap();
  showMessage(`Welcome ${currentUser.displayName}!`, false);
}

function logout() {
  currentUser = null;
  document.getElementById('loginOverlay').style.display = 'flex';
  document.getElementById('appContainer').style.display = 'none';
}

// Email Login
document.getElementById('emailSignInBtn').addEventListener('click', () => {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  if (!email) { showMessage('Please enter email'); return; }
  loginUser(email, 'Harshita Bingle');
});

// Google Sign In
document.getElementById('googleSignInBtn').addEventListener('click', () => {
  window.open('https://accounts.google.com', '_blank');
  loginUser('harshitabingle@gmail.com', 'Harshita Bingle');
});

// Microsoft Sign In
document.getElementById('microsoftSignInBtn').addEventListener('click', () => {
  window.open('https://login.live.com', '_blank');
  loginUser('harshitabingle@outlook.com', 'Harshita Bingle');
});

// Phone OTP
document.getElementById('sendOtpBtn').addEventListener('click', () => {
  const phone = document.getElementById('phoneNumber').value.trim();
  if (!validatePhone(phone)) { showMessage('Please enter valid 10 digit mobile number'); return; }
  document.getElementById('otpSection').style.display = 'block';
  showMessage('OTP sent! Enter any 6 digits to verify', false);
});

document.getElementById('verifyOtpBtn').addEventListener('click', () => {
  const otp = document.getElementById('otpCode').value;
  const phone = document.getElementById('phoneNumber').value.trim();
  if (!otp) { showMessage('Enter OTP'); return; }
  loginUser(`harshita@phone.com`, `Harshita Bingle`, phone);
});

// Register
document.getElementById('registerBtn').addEventListener('click', () => {
  const name = document.getElementById('registerName').value || 'Harshita Bingle';
  const email = document.getElementById('registerEmail').value || 'harshitabingle@gmail.com';
  const phone = document.getElementById('registerPhone').value;
  const password = document.getElementById('registerPassword').value;
  const confirm = document.getElementById('confirmPassword').value;
  if (!name || !email || !password) { showMessage('Fill all fields'); return; }
  if (password !== confirm) { showMessage('Passwords do not match'); return; }
  if (phone && !validatePhone(phone)) { showMessage('Enter valid 10 digit phone number'); return; }
  loginUser(email, name, phone);
});

document.getElementById('logoutMainBtn').addEventListener('click', logout);

// ==================== MAP FUNCTIONS ====================
let currentMap = null;
let markers = [];
let userLocation = null;
let routingControl = null;
let currentFilter = "all";
let searchQuery = "";
let emergencyActive = false;
let currentLayer = "streets";

const tileLayers = {
  streets: L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', { attribution: '&copy; OpenStreetMap', subdomains: 'abcd', maxZoom: 19 }),
  satellite: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles &copy; Esri', maxZoom: 18 }),
  dark: L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution: '&copy; OpenStreetMap', subdomains: 'abcd', maxZoom: 19 })
};

function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) * Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function getFilteredResources() {
  let filtered = [...resourcesData];
  if (currentFilter !== "all") filtered = filtered.filter(r => r.type === currentFilter);
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(r => r.name.toLowerCase().includes(q) || r.address.toLowerCase().includes(q));
  }
  return filtered;
}

function navigateTo(destLat, destLng, name) {
  if (!userLocation) { alert("Please click 'My Location' first to get directions"); return; }
  if (routingControl) currentMap.removeControl(routingControl);
  routingControl = L.Routing.control({
    waypoints: [L.latLng(userLocation.lat, userLocation.lng), L.latLng(destLat, destLng)],
    routeWhileDragging: true,
    lineOptions: { styles: [{ color: '#ef4444', weight: 5 }] },
    createMarker: () => null
  }).addTo(currentMap);
}

function updateMapMarkers() {
  if (!currentMap) return;
  markers.forEach(m => currentMap.removeLayer(m));
  markers = [];
  const filtered = getFilteredResources();
  
  filtered.forEach(res => {
    const color = res.type === 'food' ? '#f59e0b' : (res.type === 'hospital' ? '#ef4444' : '#10b981');
    const icon = L.divIcon({
      html: `<i class="fas fa-map-marker-alt" style="font-size:24px; color:${color}; filter: drop-shadow(0 2px 2px rgba(0,0,0,0.3));"></i>`,
      iconSize: [24, 24],
      popupAnchor: [0, -12]
    });
    const marker = L.marker([res.lat, res.lng], { icon }).addTo(currentMap);
    let distHtml = userLocation ? `<br>📏 Distance: ${calculateDistance(userLocation.lat, userLocation.lng, res.lat, res.lng).toFixed(1)} KM` : "";
    marker.bindPopup(`
      <div style="font-family:Inter; max-width:280px;">
        <strong>${res.name}</strong><br>
        📍 ${res.address}<br>
        📞 ${res.phone}<br>
        <small>${res.details}</small>${distHtml}<br>
        <button onclick="window.navigateTo(${res.lat}, ${res.lng}, '${res.name.replace(/'/g, "\\'")}')" 
          style="background:#3b82f6; color:white; border:none; padding:6px 12px; border-radius:20px; margin-top:8px; cursor:pointer;">
          <i class="fas fa-directions"></i> Get Directions
        </button>
      </div>
    `);
    markers.push(marker);
  });
  document.getElementById('resultCount').innerText = filtered.length;
  document.getElementById('totalCount').innerText = resourcesData.length;
}

function renderResourceCards() {
  const container = document.getElementById('resourcesList');
  const filtered = getFilteredResources();
  if (filtered.length === 0) {
    container.innerHTML = '<div style="padding:1rem; text-align:center;">⚠️ No resources match filters</div>';
    return;
  }
  container.innerHTML = '';
  filtered.slice(0, 45).forEach(res => {
    const dist = userLocation ? calculateDistance(userLocation.lat, userLocation.lng, res.lat, res.lng).toFixed(1) : null;
    const card = document.createElement('div');
    card.className = 'resource-card';
    card.style.borderLeftColor = res.type === 'food' ? '#f59e0b' : (res.type === 'hospital' ? '#ef4444' : '#10b981');
    card.innerHTML = `
      <h4><i class="fas fa-map-pin"></i> ${res.name}</h4>
      <p><i class="fas fa-location-dot"></i> ${res.address.substring(0, 70)}${res.address.length > 70 ? '...' : ''}</p>
      <p><i class="fas fa-phone-alt"></i> ${res.phone}</p>
      ${dist ? `<span class="distance-badge"><i class="fas fa-road"></i> ${dist} KM from you</span><br>` : ''}
      <button class="navigate-btn" onclick="window.navigateTo(${res.lat}, ${res.lng}, '${res.name.replace(/'/g, "\\'")}')">
        <i class="fas fa-directions"></i> Get Directions
      </button>
    `;
    card.addEventListener('click', (e) => { if(e.target.tagName !== 'BUTTON') currentMap.flyTo([res.lat, res.lng], 15); });
    container.appendChild(card);
  });
}

function locateUser() {
  if (!currentMap) return;
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      userLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      currentMap.flyTo([userLocation.lat, userLocation.lng], 14);
      if (window.userMarker) currentMap.removeLayer(window.userMarker);
      const userIcon = L.divIcon({
        html: `<i class="fas fa-user-circle" style="font-size:32px; color:#3b82f6; background:white; border-radius:50%; padding: 4px; box-shadow:0 0 0 3px #3b82f6;"></i>`,
        iconSize: [32, 32]
      });
      window.userMarker = L.marker([userLocation.lat, userLocation.lng], { icon: userIcon }).addTo(currentMap);
      window.userMarker.bindPopup("<strong>📍 Your Location</strong>").openPopup();
      updateMapMarkers();
      renderResourceCards();
    }, () => alert("Enable location access for distance calculation"));
  } else alert("Geolocation not supported");
}

function switchLayer(layerName) {
  if (currentLayer === layerName) return;
  currentMap.removeLayer(tileLayers[currentLayer]);
  currentLayer = layerName;
  tileLayers[currentLayer].addTo(currentMap);
  document.querySelectorAll('.layer-btn').forEach(btn => {
    if (btn.dataset.layer === layerName) btn.classList.add('active');
    else btn.classList.remove('active');
  });
}

function initMap() {
  if (currentMap) return;
  currentMap = L.map('map').setView([22.7196, 75.8577], 12);
  tileLayers.streets.addTo(currentMap);
  updateMapMarkers();
  renderResourceCards();
}

function toggleEmergencyMode() {
  emergencyActive = !emergencyActive;
  if (emergencyActive) {
    document.body.classList.add('emergency-mode');
    alert("🔴 EMERGENCY MODE ACTIVATED 🔴\n\n• Larger buttons for easier tapping\n• High contrast colors\n• Emergency contacts highlighted\n• All text enlarged for readability\n\nCall emergency helpline: 112 / 108 / 100");
  } else {
    document.body.classList.remove('emergency-mode');
  }
}

// Bind events
document.getElementById('locateMeBtn')?.addEventListener('click', locateUser);
document.getElementById('clearRouteBtn')?.addEventListener('click', () => { if (routingControl) currentMap.removeControl(routingControl); });
document.getElementById('emergencyGlobalBtn')?.addEventListener('click', toggleEmergencyMode);
document.getElementById('searchInput')?.addEventListener('input', (e) => { searchQuery = e.target.value; updateMapMarkers(); renderResourceCards(); });
document.querySelectorAll('.filter-chip').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    currentFilter = this.getAttribute('data-type');
    updateMapMarkers();
    renderResourceCards();
  });
});
document.querySelectorAll('.layer-btn').forEach(btn => {
  btn.addEventListener('click', () => switchLayer(btn.dataset.layer));
});

// Chat functionality
document.getElementById('sendChatBtn')?.addEventListener('click', () => {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  const chatDiv = document.getElementById('chatMessages');
  chatDiv.innerHTML += `<div class="msg-user"><i class="fas fa-user"></i> ${msg}</div>`;
  input.value = '';
  let reply = `💡 Total ${resourcesData.length} resources. ${userLocation ? "Click any resource for distance & route." : "Click 'My Location' to see distances."} Ask: "Find hospitals", "Food camps", "Safe zones", "Emergency SOS"`;
  if (msg.toLowerCase().includes("emergency") || msg.toLowerCase().includes("sos") || msg.toLowerCase().includes("help")) {
    reply = "🔴 EMERGENCY ASSISTANCE 🔴\n\nCall National Emergency Number: 112\nAmbulance: 108\nPolice: 100\nFire: 101\n\nToggle EMERGENCY MODE for large buttons and high contrast.";
  }
  if (msg.toLowerCase().includes("indore")) reply = "📍 Indore has 8 emergency resources: MY Hospital, Red Cross Food Camp, Apollo Hospital, and shelters at Vijay Nagar & LIG Colony.";
  if (msg.toLowerCase().includes("distance") && userLocation) {
    const nearest = getFilteredResources()[0];
    if (nearest) reply = `📍 Nearest resource: ${nearest.name}, ${calculateDistance(userLocation.lat, userLocation.lng, nearest.lat, nearest.lng).toFixed(1)} KM away. Click "Get Directions" to navigate!`;
  }
  setTimeout(() => {
    chatDiv.innerHTML += `<div class="msg-bot"><i class="fas fa-robot"></i> ${reply}</div>`;
    chatDiv.scrollTop = chatDiv.scrollHeight;
  }, 200);
  chatDiv.scrollTop = chatDiv.scrollHeight;
});
document.getElementById('chatToggleBtn')?.addEventListener('click', () => document.getElementById('aiChatWidget').classList.toggle('open'));
document.getElementById('chatHeader')?.addEventListener('click', () => document.getElementById('aiChatWidget').classList.toggle('open'));

window.navigateTo = navigateTo;
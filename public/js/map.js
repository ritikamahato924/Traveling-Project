var map = L.map('map').setView([
    listingData.geometry.coordinates[1], listingData.geometry.coordinates[0]], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);


// Add marker
L.marker([
  listingData.geometry.coordinates[1],
  listingData.geometry.coordinates[0]
], {color:"red"})
.addTo(map)
.bindPopup(`<strong>${listingData.title}</strong><br>${listingData.location}`)
.openPopup();


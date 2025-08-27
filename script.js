function calculateDistance() {
    // Get latitude and longitude values
    const lat1 = parseFloat(document.getElementById('lat1').value);
    const lon1 = parseFloat(document.getElementById('lon1').value);
    const lat2 = parseFloat(document.getElementById('lat2').value);
    const lon2 = parseFloat(document.getElementById('lon2').value);

    if (isNaN(lat1) || isNaN(lon1) || isNaN(lat2) || isNaN(lon2)) {
        alert("Please enter valid coordinates for both points.");
        return;
    }

    // Convert degrees to radians
    const radianConversion = Math.PI / 180;
    const lat1Rad = lat1 * radianConversion;
    const lon1Rad = lon1 * radianConversion;
    const lat2Rad = lat2 * radianConversion;
    const lon2Rad = lon2 * radianConversion;

    // Haversine formula
    const deltaLat = lat2Rad - lat1Rad;
    const deltaLon = lon2Rad - lon1Rad;
    const a = Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
              Math.cos(lat1Rad) * Math.cos(lat2Rad) *
              Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    // Radius of Earth in miles
    const radius = 3958.8;  // miles
    const distance = radius * c;

    // Display the result
    document.getElementById('distance').textContent = distance.toFixed(2);
}

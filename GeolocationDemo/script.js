const button = document.querySelector('.geo-btn');
const details = document.querySelector('.showDetails');

button.addEventListener('click', () => {
  if (navigator.geolocation) {
    details.textContent = "Fetching location... ";

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        details.innerHTML = `
          ✅ Latitude: ${lat} <br>
          ✅ Longitude: ${lon} <br>
          <a href="https://www.google.com/maps?q=${lat},${lon}" target="_blank">
             View on Google Maps
          </a>
        `;
      },
      (error) => {
        switch(error.code) {
          case error.PERMISSION_DENIED:
            details.textContent = "User denied the request for Geolocation.";
            break;
          case error.POSITION_UNAVAILABLE:
            details.textContent = "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            details.textContent = "he request to get user location timed out.";
            break;
          default:
            details.textContent = "An unknown error occurred.";
        }
      }
    );
  } else {
    details.textContent = "Geolocation is not supported by this browser.";
  }
});

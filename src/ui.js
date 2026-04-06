const resultSection = document.getElementById('weather-result');
const locationName = document.getElementById('location-name');
const temperature = document.getElementById('temperature');
const wind = document.getElementById('wind');
const description = document.getElementById('description');
const timezone = document.getElementById('timezone');
const errorMessage = document.getElementById('error-message');

export function showWeather(data) {
  errorMessage.textContent = '';
  locationName.textContent = `${data.city}, ${data.country}`;
  temperature.textContent = `${data.temperature.toFixed(1)} °C`;
  wind.textContent = `${data.windspeed.toFixed(1)} km/h`;
  description.textContent = data.description;
  timezone.textContent = `Zona horaria: ${data.timezone}`;
  resultSection.classList.remove('hidden');
}

export function showError(message) {
  resultSection.classList.add('hidden');
  errorMessage.textContent = message;
}

export function clearWeather() {
  errorMessage.textContent = '';
  resultSection.classList.add('hidden');
}

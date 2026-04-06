const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

console.log('weather-app main.js loaded');

// Tema oscuro
const themeToggle = document.getElementById('theme-toggle');
const prefersColorSchemeDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme');
const shouldBeDark = savedTheme ? savedTheme === 'dark' : prefersColorSchemeDark;

if (shouldBeDark) {
  document.body.classList.add('dark-mode');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing app');
  const form = document.getElementById('weather-form');
  const citySelect = document.getElementById('city-select');
  const resultSection = document.getElementById('weather-result');
  const locationName = document.getElementById('location-name');
  const temperature = document.getElementById('temperature');
  const wind = document.getElementById('wind');
  const description = document.getElementById('description');
  const weatherIcon = document.getElementById('weather-icon');
  const feelsLike = document.getElementById('feels-like');
  const humidity = document.getElementById('humidity');
  const temperatureRange = document.getElementById('temperature-range');
  const precipitationProbability = document.getElementById('precipitation-probability');
  const sunrise = document.getElementById('sunrise');
  const sunset = document.getElementById('sunset');
  const updatedAt = document.getElementById('updated-at');
  const timezone = document.getElementById('timezone');
  const errorMessage = document.getElementById('error-message');
  const debugMessage = document.getElementById('debug-message');
  const hourSlider = document.getElementById('hour-slider');
  const selectedHour = document.getElementById('selected-hour');
  const forecastDates = [
    document.getElementById('forecast-date-0'),
    document.getElementById('forecast-date-1'),
    document.getElementById('forecast-date-2'),
  ];
  const forecastIcons = [
    document.getElementById('forecast-icon-0'),
    document.getElementById('forecast-icon-1'),
    document.getElementById('forecast-icon-2'),
  ];
  const forecastTemps = [
    document.getElementById('forecast-temp-0'),
    document.getElementById('forecast-temp-1'),
    document.getElementById('forecast-temp-2'),
  ];
  const forecastDescs = [
    document.getElementById('forecast-desc-0'),
    document.getElementById('forecast-desc-1'),
    document.getElementById('forecast-desc-2'),
  ];

  let currentWeatherData = null;

  function updateHourDisplay(hour) {
    selectedHour.textContent = `${hour.toString().padStart(2, '0')}:00`;
  }

  function updateWeatherForHour(hour) {
    if (!currentWeatherData) return;

    const hourly = currentWeatherData.hourly;
    const hourIndex = hour;

    const temp = hourly.temperature_2m[hourIndex];
    const hourlyHumidity = hourly.relativehumidity_2m[hourIndex];
    const hourlyFeelsLike = hourly.apparent_temperature[hourIndex];
    const precipProb = hourly.precipitation_probability[hourIndex];
    const weatherCode = hourly.weathercode[hourIndex];
    const windSpeed = hourly.windspeed_10m[hourIndex];
    const windDir = hourly.winddirection_10m[hourIndex];

    // Determinar si es de noche para esta hora
    const sunrise = currentWeatherData.daily.sunrise[0];
    const sunset = currentWeatherData.daily.sunset[0];
    const sunriseHour = parseInt(sunrise.split('T')[1].split(':')[0]);
    const sunsetHour = parseInt(sunset.split('T')[1].split(':')[0]);
    const night = hour < sunriseHour || hour >= sunsetHour;

    temperature.textContent = `${temp.toFixed(1)} °C`;
    wind.textContent = `${windSpeed.toFixed(1)} km/h ${getWindDirection(windDir)}`;

    const weatherInfo = weatherDescriptions[weatherCode] || { day: '❔', night: '❔', text: 'Estado desconocido' };
    weatherIcon.textContent = night ? weatherInfo.night : weatherInfo.day;
    description.textContent = weatherInfo.text;

    feelsLike.textContent = `${hourlyFeelsLike.toFixed(1)} °C`;
    humidity.textContent = `${hourlyHumidity}%`;
    precipitationProbability.textContent = `${precipProb}%`;

    updatedAt.textContent = `Datos para las ${hour.toString().padStart(2, '0')}:00`;
  }

  hourSlider.addEventListener('input', (event) => {
    const hour = parseInt(event.target.value);
    updateHourDisplay(hour);
    updateWeatherForHour(hour);
  });


    const hourly = currentWeatherData.hourly;
    const hourIndex = hour;

    const temp = hourly.temperature_2m[hourIndex];
    const hourlyHumidity = hourly.relativehumidity_2m[hourIndex];
    const hourlyFeelsLike = hourly.apparent_temperature[hourIndex];
    const precipProb = hourly.precipitation_probability[hourIndex];
    const weatherCode = hourly.weathercode[hourIndex];
    const windSpeed = hourly.windspeed_10m[hourIndex];
    const windDir = hourly.winddirection_10m[hourIndex];

    // Determinar si es de noche para esta hora
    const sunrise = currentWeatherData.daily.sunrise[0];
    const sunset = currentWeatherData.daily.sunset[0];
    const sunriseHour = parseInt(sunrise.split('T')[1].split(':')[0]);
    const sunsetHour = parseInt(sunset.split('T')[1].split(':')[0]);
    const night = hour < sunriseHour || hour >= sunsetHour;

    temperature.textContent = `${temp.toFixed(1)} °C`;
    wind.textContent = `${windSpeed.toFixed(1)} km/h ${getWindDirection(windDir)}`;

    const weatherInfo = weatherDescriptions[weatherCode] || { day: '❔', night: '❔', text: 'Estado desconocido' };
    weatherIcon.textContent = night ? weatherInfo.night : weatherInfo.day;
    description.textContent = weatherInfo.text;

    feelsLike.textContent = `${hourlyFeelsLike.toFixed(1)} °C`;
    humidity.textContent = `${hourlyHumidity}%`;
    precipitationProbability.textContent = `${precipProb}%`;

    updatedAt.textContent = `Datos para las ${hour.toString().padStart(2, '0')}:00`;
  }

  hourSlider.addEventListener('input', (event) => {
    const hour = parseInt(event.target.value);
    updateHourDisplay(hour);
    updateWeatherForHour(hour);
  });

  const cityLocations = {
    'Madrid': { name: 'Madrid', country: 'España', latitude: 40.416775, longitude: -3.703790, timezone: 'Europe/Madrid' },
    'Barcelona': { name: 'Barcelona', country: 'España', latitude: 41.385064, longitude: 2.173404, timezone: 'Europe/Madrid' },
    'Buenos Aires': { name: 'Buenos Aires', country: 'Argentina', latitude: -34.603722, longitude: -58.381592, timezone: 'America/Argentina/Buenos_Aires' },
    'Ciudad de México': { name: 'Ciudad de México', country: 'México', latitude: 19.432608, longitude: -99.133209, timezone: 'America/Mexico_City' },
    'Mérida, Yucatán': { name: 'Mérida, Yucatán', country: 'México', latitude: 20.967370, longitude: -89.592585, timezone: 'America/Merida' },
    'Londres': { name: 'Londres', country: 'Reino Unido', latitude: 51.507351, longitude: -0.127758, timezone: 'Europe/London' },
    'Nueva York': { name: 'Nueva York', country: 'Estados Unidos', latitude: 40.712776, longitude: -74.005974, timezone: 'America/New_York' },
  };

  async function getCoordinates(city) {
    const url = `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=es`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('No se pudo obtener la ubicación.');
    }

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      throw new Error('Ciudad no encontrada.');
    }

    return data.results[0];
  }

  async function getWeather(latitude, longitude, timezone) {
    const url = `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius&windspeed_unit=kmh&precipitation_unit=mm&timezone=${encodeURIComponent(timezone)}&hourly=temperature_2m,relativehumidity_2m,apparent_temperature,precipitation_probability,weathercode,windspeed_10m,winddirection_10m&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,weathercode`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('No se pudo obtener el clima.');
    }

    const data = await response.json();
    return data;
  }

  const weatherDescriptions = {
    0: { day: '☀️', night: '🌙', text: 'Cielo despejado' },
    1: { day: '🌤️', night: '🌙', text: 'Principalmente soleado' },
    2: { day: '⛅', night: '☁️', text: 'Parcialmente nublado' },
    3: { day: '☁️', night: '☁️', text: 'Nublado' },
    45: { day: '🌫️', night: '🌫️', text: 'Neblina' },
    48: { day: '🌫️', night: '🌫️', text: 'Depósitos de escarcha' },
    51: { day: '🌦️', night: '🌧️', text: 'Llovizna ligera' },
    53: { day: '🌧️', night: '🌧️', text: 'Llovizna moderada' },
    55: { day: '🌧️', night: '🌧️', text: 'Llovizna intensa' },
    61: { day: '🌦️', night: '🌧️', text: 'Lluvia ligera' },
    63: { day: '🌧️', night: '🌧️', text: 'Lluvia moderada' },
    65: { day: '⛈️', night: '⛈️', text: 'Lluvia intensa' },
    71: { day: '🌨️', night: '🌨️', text: 'Nieve ligera' },
    73: { day: '🌨️', night: '🌨️', text: 'Nieve moderada' },
    75: { day: '❄️', night: '❄️', text: 'Nieve intensa' },
    80: { day: '🌧️', night: '🌧️', text: 'Chubascos ligeros' },
    81: { day: '🌧️', night: '🌧️', text: 'Chubascos moderados' },
    82: { day: '🌧️', night: '🌧️', text: 'Chubascos fuertes' },
  };

  function isNight(timezone) {
    try {
      const formatter = new Intl.DateTimeFormat('es-ES', { hour: 'numeric', hour12: false, timeZone: timezone });
      const hour = parseInt(formatter.format(new Date()), 10);
      return hour < 6 || hour >= 18;
    } catch (error) {
      return false;
    }
  }

  function showError(message) {
    errorMessage.textContent = message;
    resultSection.classList.add('hidden');
  }

  function findHourlyIndex(currentTime, hourlyTimes) {
    const currentHourKey = currentTime.substring(0, 13);
    return hourlyTimes.findIndex((time) => time.substring(0, 13) === currentHourKey);
  }

  function formatHour(dateTime) {
    return dateTime.includes('T') ? dateTime.split('T')[1].slice(0, 5) : dateTime;
  }

  function getWindDirection(angle) {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(angle / 22.5) % 16;
    return directions[index];
  }

  function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const day = dayNames[date.getUTCDay()];
    const dateNum = date.getUTCDate();
    return `${day} ${dateNum}`;
  }

  function showWeather(location, weatherData) {
    currentWeatherData = weatherData;
    const weather = weatherData.current_weather;
    const daily = weatherData.daily;

    errorMessage.textContent = '';
    locationName.textContent = `${location.name}, ${location.country}`;

    // Mostrar datos para la hora seleccionada inicialmente
    updateWeatherForHour(parseInt(hourSlider.value));

    temperatureRange.textContent = `${daily.temperature_2m_max[0].toFixed(1)} °C / ${daily.temperature_2m_min[0].toFixed(1)} °C`;
    sunrise.textContent = formatHour(daily.sunrise[0]);
    sunset.textContent = formatHour(daily.sunset[0]);
    timezone.textContent = `Zona horaria: ${location.timezone}`;
    resultSection.classList.remove('hidden');

    for (let i = 0; i < 3; i++) {
      const forecastWeatherCode = daily.weathercode[i];
      const forecastWeatherInfo = weatherDescriptions[forecastWeatherCode] || { day: '❔', night: '❔', text: 'Estado desconocido' };
      
      forecastDates[i].textContent = formatDate(daily.time[i]);
      forecastIcons[i].textContent = forecastWeatherInfo.day;
      forecastTemps[i].textContent = `${daily.temperature_2m_max[i].toFixed(1)}° / ${daily.temperature_2m_min[i].toFixed(1)}°`;
      forecastDescs[i].textContent = forecastWeatherInfo.text;
    }
  }

  form.addEventListener('submit', async (event) => {
    console.log('Form submitted');
    event.preventDefault();
    const city = citySelect.value.trim();
    console.log('Selected city:', city);
    debugMessage.textContent = `Buscando clima para: ${city}`;

    if (!city) {
      showError('Por favor selecciona una ciudad.');
      return;
    }

    try {
      const location = cityLocations[city] || await getCoordinates(city);
      console.log('Location:', location);
      const weather = await getWeather(location.latitude, location.longitude, location.timezone);
      console.log('Weather data:', weather);
      showWeather(location, weather);
    } catch (error) {
      showError(error.message);
      console.error(error);
    }
  });
});

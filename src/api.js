import { API_CONFIG } from '../config/api-config.js';

const weatherCodeDescriptions = {
  0: 'Cielo despejado',
  1: 'Parcialmente nublado',
  2: 'Nublado',
  3: 'Nublado',
  45: 'Neblina',
  48: 'Depositos de escarcha',
  51: 'Llovizna ligera',
  53: 'Llovizna moderada',
  55: 'Llovizna intensa',
  61: 'Lluvia ligera',
  63: 'Lluvia moderada',
  65: 'Lluvia intensa',
  71: 'Nieve ligera',
  73: 'Nieve moderada',
  75: 'Nieve intensa',
  80: 'Chubascos ligeros',
  81: 'Chubascos moderados',
  82: 'Chubascos fuertes',
};

async function fetchCoordinates(city) {
  const url = `${API_CONFIG.GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=es`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Error al obtener la ubicación.');
  }

  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error('No se encontró la ciudad ingresada.');
  }

  return data.results[0];
}

async function fetchWeather(latitude, longitude, timezone) {
  const url = `${API_CONFIG.WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius&windspeed_unit=kmh&timezone=${encodeURIComponent(timezone)}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Error al obtener los datos del clima.');
  }

  const data = await response.json();
  return data.current_weather;
}

export async function fetchWeatherByCity(city) {
  const location = await fetchCoordinates(city);
  const currentWeather = await fetchWeather(location.latitude, location.longitude, location.timezone);

  return {
    city: location.name,
    country: location.country,
    temperature: currentWeather.temperature,
    windspeed: currentWeather.windspeed,
    weathercode: currentWeather.weathercode,
    description: weatherCodeDescriptions[currentWeather.weathercode] || 'Clima desconocido',
    timezone: location.timezone,
  };
}

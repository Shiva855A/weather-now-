
const BASE_GEO = 'https://geocoding-api.open-meteo.com/v1/search';
const BASE_FORECAST = 'https://api.open-meteo.com/v1/forecast';

// Map of WMO weather codes to simple labels & emojis
export const WEATHER_CODE = {
  0: {label: 'Clear sky', emoji:'☀️'},
  1: {label: 'Mainly clear', emoji:'🌤️'},
  2: {label: 'Partly cloudy', emoji:'⛅'},
  3: {label: 'Overcast', emoji:'☁️'},
  45: {label: 'Fog', emoji:'🌫️'},
  48: {label: 'Depositing rime fog', emoji:'🌫️'},
  51: {label: 'Drizzle: Light', emoji:'🌦️'},
  53: {label: 'Drizzle: Moderate', emoji:'🌦️'},
  55: {label: 'Drizzle: Dense', emoji:'🌧️'},
  61: {label: 'Rain: Slight', emoji:'🌦️'},
  63: {label: 'Rain: Moderate', emoji:'🌧️'},
  65: {label: 'Rain: Heavy', emoji:'🌧️'},
  71: {label: 'Snow fall: Slight', emoji:'🌨️'},
  73: {label: 'Snow fall: Moderate', emoji:'🌨️'},
  75: {label: 'Snow fall: Heavy', emoji:'❄️'},
  80: {label: 'Rain showers: Slight', emoji:'🌦️'},
  81: {label: 'Rain showers: Moderate', emoji:'🌧️'},
  82: {label: 'Rain showers: Violent', emoji:'⛈️'},
  95: {label: 'Thunderstorm', emoji:'⛈️'},
  96: {label: 'Thunderstorm with slight hail', emoji:'⛈️'},
  99: {label: 'Thunderstorm with heavy hail', emoji:'⛈️'}
};

export async function searchPlaces(query, {count=5}={}) {
  const url = new URL(BASE_GEO);
  url.searchParams.set('name', query);
  url.searchParams.set('count', count);
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to search places');
  const data = await res.json();
  return (data.results || []).map(p => ({
    id: `${p.id}`,
    name: p.name,
    country: p.country,
    admin1: p.admin1,
    lat: p.latitude,
    lon: p.longitude,
    timezone: p.timezone
  }));
}

export async function fetchWeather({lat, lon}) {
  const url = new URL(BASE_FORECAST);
  url.searchParams.set('latitude', lat);
  url.searchParams.set('longitude', lon);
  url.searchParams.set('current', [
    'temperature_2m',
    'apparent_temperature',
    'is_day',
    'precipitation',
    'weather_code',
    'wind_speed_10m',
    'wind_direction_10m',
    'relative_humidity_2m'
  ].join(','));
  url.searchParams.set('hourly', [
    'temperature_2m',
    'weather_code',
    'precipitation_probability',
    'wind_speed_10m'
  ].join(','));
  url.searchParams.set('forecast_days', 2);
  url.searchParams.set('timezone', 'auto');

  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch weather');
  return res.json();
}

import axios from 'axios';
import { WeatherData, ForecastData, GeocodingResult } from '../types/weather';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

export const weatherApi = {
  // Get coordinates from city name
  getCityCoordinates: async (cityName: string): Promise<GeocodingResult> => {
    const response = await axios.get<{ results: GeocodingResult[] }>(
      `${GEOCODING_URL}?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
    );
    
    if (!response.data.results || response.data.results.length === 0) {
      throw new Error('City not found');
    }
    
    return response.data.results[0];
  },

  // Get current weather by coordinates
  getCurrentWeather: async (cityName: string): Promise<WeatherData> => {
    // First get coordinates
    const city = await weatherApi.getCityCoordinates(cityName);
    
    // Then get weather data
    const response = await axios.get(
      `${WEATHER_URL}?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl&timezone=auto`
    );
    
    return {
      city: {
        name: city.name,
        country: city.country_code,
        latitude: city.latitude,
        longitude: city.longitude,
      },
      current: response.data.current,
      current_units: response.data.current_units,
    };
  },

  // Get hourly forecast
  getForecast: async (cityName: string): Promise<ForecastData> => {
    // First get coordinates
    const city = await weatherApi.getCityCoordinates(cityName);
    
    // Get 24-hour forecast
    const response = await axios.get<ForecastData>(
      `${WEATHER_URL}?latitude=${city.latitude}&longitude=${city.longitude}&hourly=temperature_2m,weather_code&timezone=auto&forecast_days=2`
    );
    
    // Return only next 24 hours
    const now = new Date();
    const next24Hours = response.data.hourly.time
      .map((time, index) => ({
        time,
        temperature: response.data.hourly.temperature_2m[index],
        weatherCode: response.data.hourly.weather_code[index],
      }))
      .filter((item) => new Date(item.time) >= now)
      .slice(0, 24);
    
    return {
      hourly: {
        time: next24Hours.map((item) => item.time),
        temperature_2m: next24Hours.map((item) => item.temperature),
        weather_code: next24Hours.map((item) => item.weatherCode),
      },
      hourly_units: response.data.hourly_units,
    };
  },
};

// Weather code descriptions for Open-Meteo
export const getWeatherDescription = (code: number): string => {
  const weatherCodes: Record<number, string> = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
  };
  
  return weatherCodes[code] || 'Unknown';
};

// Get weather emoji based on weather code
export const getWeatherEmoji = (code: number): string => {
  if (code === 0) return '☀️';
  if (code >= 1 && code <= 3) return '⛅';
  if (code >= 45 && code <= 48) return '🌫️';
  if (code >= 51 && code <= 55) return '🌦️';
  if (code >= 61 && code <= 65) return '🌧️';
  if (code >= 71 && code <= 77) return '❄️';
  if (code >= 80 && code <= 82) return '🌧️';
  if (code >= 85 && code <= 86) return '🌨️';
  if (code >= 95 && code <= 99) return '⛈️';
  return '🌤️';
};
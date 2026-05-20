import axios from 'axios';

const API_KEY = '4daf7d62a3003ddb5ea6c57ae1652e9c';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Simple in-memory cache to prevent excessive API calls
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const fetchWithCache = async (url, params) => {
  const cacheKey = `${url}?${new URLSearchParams(params).toString()}`;
  
  if (cache.has(cacheKey)) {
    const { data, timestamp } = cache.get(cacheKey);
    if (Date.now() - timestamp < CACHE_DURATION) {
      return data;
    }
  }

  const response = await axios.get(url, { params });
  cache.set(cacheKey, { data: response.data, timestamp: Date.now() });
  return response.data;
};

export const weatherApi = {
  getCurrentWeather: async (city, unit = 'metric') => {
    try {
      return await fetchWithCache(`${BASE_URL}/weather`, {
        q: city,
        appid: API_KEY,
        units: unit,
      });
    } catch (error) {
      if (error.response && error.response.status === 404) {
        throw new Error('City not found');
      }
      throw new Error('Failed to fetch weather data');
    }
  },

  getWeatherByCoords: async (lat, lon, unit = 'metric') => {
    try {
      return await fetchWithCache(`${BASE_URL}/weather`, {
        lat,
        lon,
        appid: API_KEY,
        units: unit,
      });
    } catch (error) {
      throw new Error('Failed to fetch weather data');
    }
  },

  getForecastByCoords: async (lat, lon, unit = 'metric') => {
    try {
      return await fetchWithCache(`${BASE_URL}/forecast`, {
        lat,
        lon,
        appid: API_KEY,
        units: unit,
      });
    } catch (error) {
      throw new Error('Failed to fetch forecast data');
    }
  },
  
  getAirQuality: async (lat, lon) => {
    try {
      return await fetchWithCache(`${BASE_URL}/air_pollution`, {
        lat,
        lon,
        appid: API_KEY,
      });
    } catch (error) {
      throw new Error('Failed to fetch air quality data');
    }
  }
};

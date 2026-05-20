import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { weatherApi } from '../services/weatherApi';
import { useTheme } from './ThemeContext';

const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const { unit } = useTheme();
  
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Settings/State
  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem('recentSearches');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localstorage
  useEffect(() => {
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addRecentSearch = (city) => {
    setRecentSearches(prev => {
      const filtered = prev.filter(c => c.toLowerCase() !== city.toLowerCase());
      return [city, ...filtered].slice(0, 5); // Keep last 5
    });
  };

  const toggleBookmark = (city) => {
    setBookmarks(prev => {
      if (prev.includes(city)) {
        return prev.filter(c => c !== city);
      }
      return [...prev, city];
    });
  };

  const fetchWeather = useCallback(async (query, isCoordinates = false) => {
    setLoading(true);
    setError(null);
    try {
      let current;
      if (isCoordinates) {
        current = await weatherApi.getWeatherByCoords(query.lat, query.lon, unit);
      } else {
        current = await weatherApi.getCurrentWeather(query, unit);
      }
      
      const [forecast, aqi] = await Promise.all([
        weatherApi.getForecastByCoords(current.coord.lat, current.coord.lon, unit),
        weatherApi.getAirQuality(current.coord.lat, current.coord.lon)
      ]);

      setWeatherData(current);
      setForecastData(forecast);
      setAirQuality(aqi);
      
      if (!isCoordinates) {
        addRecentSearch(current.name);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      setWeatherData(null);
      setForecastData(null);
      setAirQuality(null);
    } finally {
      setLoading(false);
    }
  }, [unit]);

  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    return fetchWeather({ lat, lon }, true);
  }, [fetchWeather]);

  // Initial load
  useEffect(() => {
    if (!weatherData) {
      // Try to get user's location, fallback to default city
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
          },
          () => {
            fetchWeather('London'); // Fallback
          }
        );
      } else {
        fetchWeather('London');
      }
    } else {
      // Re-fetch when unit changes
      fetchWeatherByCoords(weatherData.coord.lat, weatherData.coord.lon);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  return (
    <WeatherContext.Provider 
      value={{
        weatherData,
        forecastData,
        airQuality,
        loading,
        error,
        fetchWeather,
        fetchWeatherByCoords,
        recentSearches,
        bookmarks,
        toggleBookmark,
        addRecentSearch
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => useContext(WeatherContext);

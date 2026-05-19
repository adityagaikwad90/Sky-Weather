import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import { weatherApi } from './services/weatherApi';
import { CloudRain } from 'lucide-react';

function App() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Default city on load
  useEffect(() => {
    handleSearch('London');
  }, []);

  const handleSearch = async (city) => {
    setIsLoading(true);
    setError(null);
    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherApi.getCurrentWeather(city),
        weatherApi.getForecast(city),
      ]);
      setCurrentWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message || 'Something went wrong');
      setCurrentWeather(null);
      setForecast(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }} className="animate-fade-in">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <CloudRain size={48} color="#A4CA39" />
          <h1 style={{ fontSize: '3rem', fontWeight: '700', letterSpacing: '-1px' }}>SkyCast</h1>
        </div>
        <p style={{ color: 'var(--secondary-color)', fontSize: '1.2rem' }}>
          Discover the weather in every city.
        </p>
      </div>

      <SearchBar onSearch={handleSearch} isLoading={isLoading} />

      {isLoading && (
        <div className="loading-spinner">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2v4" />
            <path d="M12 18v4" />
            <path d="M4.93 4.93l2.83 2.83" />
            <path d="M16.24 16.24l2.83 2.83" />
            <path d="M2 12h4" />
            <path d="M18 12h4" />
            <path d="M4.93 19.07l2.83-2.83" />
            <path d="M16.24 7.76l2.83-2.83" />
          </svg>
        </div>
      )}

      {error && !isLoading && (
        <div className="glass-panel animate-fade-in" style={{ textAlign: 'center', color: '#ff6b6b', border: '1px solid rgba(255, 107, 107, 0.3)' }}>
          <h3>{error}</h3>
          <p style={{ marginTop: '0.5rem', color: 'var(--secondary-color)' }}>Please try another city name.</p>
        </div>
      )}

      {!isLoading && !error && currentWeather && (
        <>
          <CurrentWeather weather={currentWeather} />
          <Forecast forecast={forecast} />
        </>
      )}
    </>
  );
}

export default App;

import React from 'react';
import { Cloud, Droplets, Wind, Sun, CloudRain, CloudLightning, Snowflake, CloudFog } from 'lucide-react';

const getWeatherIcon = (weatherCode, size = 64) => {
  // Map OpenWeatherMap icon codes to Lucide icons
  // https://openweathermap.org/weather-conditions
  if (!weatherCode) return <Sun size={size} />;
  
  const code = weatherCode.substring(0, 2);
  switch (code) {
    case '01': return <Sun size={size} color="#FFD700" />;
    case '02':
    case '03':
    case '04': return <Cloud size={size} color="#E0E0E0" />;
    case '09':
    case '10': return <CloudRain size={size} color="#A4CA39" />;
    case '11': return <CloudLightning size={size} color="#FFD700" />;
    case '13': return <Snowflake size={size} color="#FFFFFF" />;
    case '50': return <CloudFog size={size} color="#B0C4DE" />;
    default: return <Sun size={size} color="#FFD700" />;
  }
};

const CurrentWeather = ({ weather }) => {
  if (!weather) return null;

  return (
    <div className="glass-panel animate-fade-in" style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 style={{ fontSize: '2.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>
        {weather.name}, {weather.sys.country}
      </h2>
      <p style={{ fontSize: '1.2rem', color: 'var(--secondary-color)', textTransform: 'capitalize', marginBottom: '2rem' }}>
        {weather.weather[0].description}
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
        <div style={{ filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.3))' }}>
          {getWeatherIcon(weather.weather[0].icon, 100)}
        </div>
        <div style={{ fontSize: '5rem', fontWeight: '700', lineHeight: 1 }}>
          {Math.round(weather.main.temp)}°
        </div>
      </div>

      <div style={{ display: 'flex', gap: '3rem', width: '100%', justifyContent: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <Droplets size={24} color="var(--secondary-color)" />
          <span style={{ fontSize: '1.2rem', fontWeight: '500' }}>{weather.main.humidity}%</span>
          <span style={{ fontSize: '0.9rem', color: 'var(--secondary-color)' }}>Humidity</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <Wind size={24} color="var(--secondary-color)" />
          <span style={{ fontSize: '1.2rem', fontWeight: '500' }}>{weather.wind.speed} m/s</span>
          <span style={{ fontSize: '0.9rem', color: 'var(--secondary-color)' }}>Wind</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.2rem', fontWeight: '500' }}>{Math.round(weather.main.feels_like)}°</span>
          <span style={{ fontSize: '0.9rem', color: 'var(--secondary-color)' }}>Feels Like</span>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;

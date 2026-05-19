import React from 'react';
import { Cloud, Sun, CloudRain, CloudLightning, Snowflake, CloudFog } from 'lucide-react';

const getWeatherIcon = (weatherCode, size = 32) => {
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

const Forecast = ({ forecast }) => {
  if (!forecast || !forecast.list) return null;

  // Filter to get one forecast per day (e.g., around noon)
  const dailyForecasts = forecast.list.filter((item) => item.dt_txt.includes('12:00:00'));

  return (
    <div className="glass-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: '500' }}>5-Day Forecast</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem' }}>
        {dailyForecasts.map((day, index) => {
          const date = new Date(day.dt * 1000);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          
          return (
            <div 
              key={index} 
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                padding: '1.5rem 1rem',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '16px',
                border: '1px solid var(--glass-border)',
                transition: 'transform 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontWeight: '500', marginBottom: '0.5rem' }}>{dayName}</div>
              <div style={{ marginBottom: '1rem' }}>
                {getWeatherIcon(day.weather[0].icon)}
              </div>
              <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>
                {Math.round(day.main.temp)}°
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--secondary-color)', marginTop: '0.5rem', textTransform: 'capitalize', textAlign: 'center' }}>
                {day.weather[0].main}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;

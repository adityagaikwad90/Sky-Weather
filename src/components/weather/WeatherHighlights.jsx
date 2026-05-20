import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { useWeather } from '../../context/WeatherContext';
import { getAqiLevel, formatTime } from '../../utils/helpers';
import { Wind, Droplets, Sun, Sunrise, Sunset, Gauge, Navigation } from 'lucide-react';

export const HighlightCard = ({ title, value, icon, description, valueClassName }) => (
  <GlassCard className="p-6 flex flex-col justify-between">
    <div className="flex items-center gap-2 text-secondary mb-4">
      {icon}
      <h4 className="font-medium">{title}</h4>
    </div>
    <div>
      <div className={`text-3xl font-bold mb-1 ${valueClassName || ''}`}>{value}</div>
      <p className="text-sm text-secondary">{description}</p>
    </div>
  </GlassCard>
);

export const WeatherHighlights = () => {
  const { weatherData, airQuality, unit } = useWeather();
  if (!weatherData) return null;

  const { main, wind, sys, visibility } = weatherData;
  const speedUnit = unit === 'metric' ? 'm/s' : 'mph';

  const aqiData = airQuality?.list?.[0]?.main?.aqi;
  const aqiInfo = getAqiLevel(aqiData);



  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
      <HighlightCard
        title="Air Quality Index"
        icon={<Wind className="w-5 h-5" />}
        value={aqiData || 'N/A'}
        valueClassName={aqiInfo.color}
        description={aqiInfo.label}
      />
      
      <HighlightCard
        title="Wind Status"
        icon={<Navigation className="w-5 h-5" />}
        value={`${wind.speed} ${speedUnit}`}
        description={`Direction: ${wind.deg}°`}
      />

      <HighlightCard
        title="Sunrise & Sunset"
        icon={<Sun className="w-5 h-5" />}
        value={formatTime(sys.sunrise, weatherData.timezone)}
        description={`Sunset: ${formatTime(sys.sunset, weatherData.timezone)}`}
      />

      <HighlightCard
        title="Humidity"
        icon={<Droplets className="w-5 h-5" />}
        value={`${main.humidity}%`}
        description="The dew point is 15° right now"
      />

      <HighlightCard
        title="Visibility"
        icon={<Sun className="w-5 h-5" />}
        value={`${(visibility / 1000).toFixed(1)} km`}
        description="Haze is affecting visibility"
      />

      <HighlightCard
        title="Pressure"
        icon={<Gauge className="w-5 h-5" />}
        value={`${main.pressure} hPa`}
        description="Normal pressure"
      />
    </div>
  );
};



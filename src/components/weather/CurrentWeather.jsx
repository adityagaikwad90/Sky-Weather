import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { getWeatherIcon, generateSmartRecommendation } from '../../utils/helpers';
import { MapPin, Navigation } from 'lucide-react';
import { useWeather } from '../../context/WeatherContext';

export const CurrentWeather = () => {
  const { weatherData, unit } = useWeather();
  
  if (!weatherData) return null;

  const { name, sys, main, weather, wind } = weatherData;
  const isDay = weatherData.dt > sys.sunrise && weatherData.dt < sys.sunset;
  const tempUnit = unit === 'metric' ? 'C' : 'F';

  return (
    <GlassCard className="p-8 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-6 h-6 text-accent" />
            <h2 className="text-3xl font-bold">{name}, {sys.country}</h2>
          </div>
        </div>
        <p className="text-secondary text-lg mb-8">{weather[0].description.charAt(0).toUpperCase() + weather[0].description.slice(1)}</p>
      </div>

      <div className="flex items-center justify-between my-8">
        <div className="text-[6rem] font-bold leading-none tracking-tighter">
          {Math.round(main.temp)}°
        </div>
        <div className="animate-float">
          {getWeatherIcon(weather[0].id, isDay, "w-32 h-32")}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-secondary">
          <span>Feels like {Math.round(main.feels_like)}°{tempUnit}</span>
          <span className="mx-2">•</span>
          <Navigation className="w-4 h-4" />
          <span>Wind {wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}</span>
        </div>
        
        <div className="mt-4 p-4 rounded-xl bg-accent/10 border border-accent/20">
          <p className="text-sm font-medium">💡 Smart Suggestion:</p>
          <p className="text-sm text-secondary mt-1">{generateSmartRecommendation(weather[0].id, main.temp)}</p>
        </div>
      </div>
    </GlassCard>
  );
};

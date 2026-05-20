import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { useWeather } from '../../context/WeatherContext';
import { getWeatherIcon, formatTime } from '../../utils/helpers';

export const HourlyForecast = () => {
  const { forecastData } = useWeather();
  if (!forecastData) return null;

  // Get next 24 hours (8 items, since API returns 3-hour intervals)
  const hourlyData = forecastData.list.slice(0, 8);

  return (
    <GlassCard className="p-6">
      <h3 className="text-xl font-bold mb-6">Today's Forecast</h3>
      <div className="flex justify-between items-center overflow-x-auto pb-4 gap-4 scrollbar-hide">
        {hourlyData.map((item, index) => {
          const isDay = item.sys.pod === 'd';
          return (
            <div key={index} className="flex flex-col items-center min-w-[80px] p-3 rounded-2xl hover:bg-white/10 dark:hover:bg-white/5 transition-colors cursor-pointer">
              <span className="text-sm text-secondary mb-3">
                {index === 0 ? 'Now' : formatTime(item.dt, forecastData.city.timezone)}
              </span>
              {getWeatherIcon(item.weather[0].id, isDay, "w-10 h-10 mb-3")}
              <span className="text-lg font-bold">{Math.round(item.main.temp)}°</span>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};

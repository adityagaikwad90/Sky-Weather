import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { useWeather } from '../../context/WeatherContext';
import { getWeatherIcon, formatDate } from '../../utils/helpers';

export const DailyForecast = () => {
  const { forecastData } = useWeather();
  if (!forecastData) return null;

  // Extract one reading per day (e.g., at 12:00 PM) for 5 days
  const dailyData = forecastData.list.filter(item => item.dt_txt.includes('12:00:00'));

  return (
    <GlassCard className="p-6">
      <h3 className="text-xl font-bold mb-6">5-Day Forecast</h3>
      <div className="space-y-4">
        {dailyData.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/10 dark:hover:bg-white/5 transition-colors">
            <span className="w-24 text-secondary font-medium">
              {index === 0 ? 'Today' : formatDate(item.dt)}
            </span>
            <div className="flex items-center gap-4">
              {getWeatherIcon(item.weather[0].id, true, "w-8 h-8")}
              <span className="text-sm text-secondary w-16 text-left capitalize">
                {item.weather[0].main}
              </span>
            </div>
            <span className="font-bold w-12 text-right">
              {Math.round(item.main.temp)}°
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};

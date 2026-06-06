import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { useWeather } from '../../context/WeatherContext';
import { getWeatherIcon, formatDate } from '../../utils/helpers';

export const DailyForecast = () => {
  const { forecastData } = useWeather();
  if (!forecastData) return null;

  // Group forecast by calendar day to extract true min and max temperatures
  const dailyGroups = {};
  forecastData.list.forEach(item => {
    // Get date string (e.g. "Fri")
    const date = new Date(item.dt * 1000);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
    const dateKey = date.toDateString(); // unique key per day

    if (!dailyGroups[dateKey]) {
      dailyGroups[dateKey] = {
        dayName,
        temps: [],
        weatherId: item.weather[0].id,
        mainState: item.weather[0].main,
        dt: item.dt
      };
    }
    dailyGroups[dateKey].temps.push(item.main.temp);
  });

  const dailyData = Object.entries(dailyGroups).map(([dateKey, group]) => {
    const min = Math.min(...group.temps);
    const max = Math.max(...group.temps);
    return {
      dayName: group.dayName,
      min: Math.round(min),
      max: Math.round(max),
      weatherId: group.weatherId,
      description: group.mainState,
      dt: group.dt,
      dateKey
    };
  }).slice(0, 5); // Keep 5 days

  // Find absolute max/min temperatures for scaling visual range bars
  const absoluteMin = Math.min(...dailyData.map(d => d.min));
  const absoluteMax = Math.max(...dailyData.map(d => d.max));
  const tempRange = absoluteMax - absoluteMin || 1;

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-bold font-display mb-6 tracking-tight">5-Day Forecast</h3>
      <div className="space-y-4">
        {dailyData.map((item, index) => {
          const leftPercent = ((item.min - absoluteMin) / tempRange) * 100;
          const widthPercent = ((item.max - item.min) / tempRange) * 100;
          
          return (
            <div key={item.dateKey} className="flex items-center justify-between p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-300">
              <span className="w-16 text-secondary text-sm font-semibold">
                {index === 0 ? 'Today' : item.dayName}
              </span>
              
              <div className="flex items-center gap-3.5 w-24">
                {getWeatherIcon(item.weatherId, true, "w-6 h-6 text-primary")}
                <span className="text-xs text-secondary font-medium capitalize truncate">
                  {item.description}
                </span>
              </div>

              {/* High/Low Temperature range bar visualizer */}
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-semibold text-secondary w-7 text-right">
                  {item.min}°
                </span>
                
                <div className="w-16 sm:w-20 h-1.5 rounded-full bg-black/5 dark:bg-white/10 relative overflow-hidden">
                  <div 
                    className="absolute h-full rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 dark:from-blue-500 dark:to-indigo-400"
                    style={{ 
                      left: `${leftPercent}%`, 
                      width: `${Math.max(widthPercent, 12)}%` 
                    }}
                  />
                </div>

                <span className="text-xs font-bold w-7 text-right">
                  {item.max}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};

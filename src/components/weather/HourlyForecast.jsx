import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { useWeather } from '../../context/WeatherContext';
import { getWeatherIcon, formatTime } from '../../utils/helpers';
import { motion } from 'framer-motion';

export const HourlyForecast = () => {
  const { forecastData } = useWeather();
  if (!forecastData) return null;

  // Get next 24 hours (8 items, since API returns 3-hour intervals)
  const hourlyData = forecastData.list.slice(0, 8);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-bold font-display mb-6 tracking-tight">Hourly Forecast</h3>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex justify-between items-center overflow-x-auto pb-2 gap-4 scrollbar-hide"
      >
        {hourlyData.map((item, index) => {
          const isDay = item.sys.pod === 'd';
          return (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className={`flex flex-col items-center min-w-[90px] p-4 rounded-2xl transition-all duration-300 cursor-pointer border ${
                index === 0 
                  ? 'bg-accent/15 border-accent/20 text-accent font-semibold shadow-[var(--accent-glow)]' 
                  : 'bg-white/5 border-transparent hover:bg-white/10 dark:hover:bg-white/5 hover:border-white/10'
              }`}
            >
              <span className="text-xs text-secondary mb-3.5 font-medium tracking-wide">
                {index === 0 ? 'Now' : formatTime(item.dt, forecastData.city.timezone).split(' ')[0] + ' ' + formatTime(item.dt, forecastData.city.timezone).split(' ')[1]}
              </span>
              <div className="animate-float" style={{ animationDelay: `${index * 0.1}s` }}>
                {getWeatherIcon(item.weather[0].id, isDay, "w-8 h-8 mb-3.5 text-primary")}
              </div>
              <span className="text-base font-bold font-display">
                {Math.round(item.main.temp)}°
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </GlassCard>
  );
};

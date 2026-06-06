import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { useWeather } from '../../context/WeatherContext';
import { getAqiLevel, formatTime } from '../../utils/helpers';
import { Wind, Droplets, Sun, Sunrise, Sunset, Gauge, Navigation, Eye } from 'lucide-react';

export const WeatherHighlights = () => {
  const { weatherData, airQuality, unit } = useWeather();
  if (!weatherData) return null;

  const { main, wind, sys, visibility } = weatherData;
  const speedUnit = unit === 'metric' ? 'm/s' : 'mph';

  const aqiData = airQuality?.list?.[0]?.main?.aqi;
  const aqiInfo = getAqiLevel(aqiData);

  // 1. Humidity Circle calculation
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const humidityOffset = circumference - (main.humidity / 100) * circumference;

  // 2. Sunrise / Sunset Arc calculations
  const now = weatherData.dt;
  const sunrise = sys.sunrise;
  const sunset = sys.sunset;
  const totalDaylight = sunset - sunrise;
  const currentProgress = now > sunrise && now < sunset ? (now - sunrise) / totalDaylight : now >= sunset ? 1 : 0;
  
  // Semicircle coordinates (cx=50, cy=50, r=36) from angle 180 deg (left) to 0 deg (right)
  const angle = 180 - currentProgress * 180;
  const rad = (angle * Math.PI) / 180;
  const sunX = 50 + 36 * Math.cos(rad);
  const sunY = 50 - 36 * Math.sin(rad);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      {/* Air Quality Index Card */}
      <GlassCard className="p-6 flex flex-col justify-between h-[200px]">
        <div className="flex items-center justify-between text-secondary">
          <div className="flex items-center gap-2">
            <Wind className="w-5 h-5 text-indigo-500" />
            <h4 className="font-semibold text-sm">Air Quality</h4>
          </div>
          <span className="text-xs font-bold bg-black/5 dark:bg-white/5 py-1 px-2.5 rounded-full">
            AQI {aqiData || 'N/A'}
          </span>
        </div>
        
        <div className="my-3">
          <div className={`text-2xl font-bold font-display ${aqiInfo.color}`}>
            {aqiInfo.label}
          </div>
          <p className="text-xs text-secondary mt-1">
            Standard index based on PM2.5, PM10, and ozone.
          </p>
        </div>

        {/* Horizontal Progress Track for AQI */}
        <div className="w-full">
          <div className="h-2 rounded-full w-full bg-gradient-to-r from-green-400 via-yellow-400 via-orange-400 to-purple-500 relative">
            {aqiData && (
              <div 
                className="absolute w-3.5 h-3.5 -top-[3px] rounded-full bg-white border-2 border-primary shadow-md transition-all duration-500"
                style={{ left: `calc(${((aqiData - 1) / 4) * 100}% - 7px)` }}
              />
            )}
          </div>
          <div className="flex justify-between text-[10px] text-secondary mt-1.5 font-bold uppercase">
            <span>Good</span>
            <span>Poor</span>
          </div>
        </div>
      </GlassCard>

      {/* Wind Status Card */}
      <GlassCard className="p-6 flex flex-col justify-between h-[200px]">
        <div className="flex items-center gap-2 text-secondary">
          <Navigation className="w-5 h-5 text-indigo-500" />
          <h4 className="font-semibold text-sm">Wind Status</h4>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-3xl font-bold font-display">
              {wind.speed} <span className="text-sm font-normal text-secondary">{speedUnit}</span>
            </div>
            <p className="text-xs text-secondary mt-1">
              Direction: {wind.deg}°
            </p>
          </div>

          {/* Compass Visualizer */}
          <div className="w-16 h-16 rounded-full border border-black/10 dark:border-white/10 relative flex items-center justify-center bg-black/5 dark:bg-white/5">
            <span className="absolute text-[8px] top-1 font-bold text-secondary">N</span>
            <span className="absolute text-[8px] right-1 font-bold text-secondary">E</span>
            <span className="absolute text-[8px] bottom-1 font-bold text-secondary">S</span>
            <span className="absolute text-[8px] left-1 font-bold text-secondary">W</span>
            <div 
              className="w-1.5 h-10 bg-accent rounded-full transition-transform duration-1000 flex flex-col justify-between p-[1px]"
              style={{ transform: `rotate(${wind.deg}deg)` }}
            >
              <div className="w-full h-2 bg-red-500 rounded-full" />
              <div className="w-full h-2 bg-accent rounded-full" />
            </div>
            <div className="w-2.5 h-2.5 rounded-full bg-primary absolute border-2 border-white shadow-sm" />
          </div>
        </div>

        <p className="text-[11px] text-secondary font-medium italic">
          {wind.gust ? `Gusts up to ${wind.gust} ${speedUnit}` : 'Steady atmospheric flow'}
        </p>
      </GlassCard>

      {/* Sunrise & Sunset Card */}
      <GlassCard className="p-6 flex flex-col justify-between h-[200px]">
        <div className="flex items-center gap-2 text-secondary">
          <Sun className="w-5 h-5 text-indigo-500" />
          <h4 className="font-semibold text-sm">Sun Position</h4>
        </div>

        <div className="relative h-20 w-full overflow-hidden mt-2 flex items-center justify-center">
          <svg viewBox="0 0 100 50" className="w-full h-full max-w-[150px]">
            {/* Semicircle track */}
            <path 
              d="M 14 50 A 36 36 0 0 1 86 50" 
              fill="none" 
              className="gauge-track" 
              strokeWidth="2.5" 
              strokeDasharray="2, 2"
            />
            {/* Sunlight progress */}
            <path 
              d="M 14 50 A 36 36 0 0 1 86 50" 
              fill="none" 
              stroke="url(#sunProgressGradient)" 
              strokeWidth="2.5" 
              strokeDasharray="100"
              strokeDashoffset={100 - currentProgress * 100}
            />
            
            <defs>
              <linearGradient id="sunProgressGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
            </defs>

            {/* Glowing Sun Position */}
            <circle 
              cx={sunX} 
              cy={sunY} 
              r="4" 
              fill="#f59e0b" 
              className="shadow-sm" 
              filter="drop-shadow(0 0 3px rgba(245, 158, 11, 0.8))"
            />
          </svg>

          {/* Absolute labels */}
          <div className="absolute bottom-1 w-full flex justify-between px-2 text-[10px] text-secondary font-semibold">
            <span className="flex flex-col items-center">
              <Sunrise className="w-3 h-3 mb-0.5 text-amber-500" />
              {formatTime(sys.sunrise, weatherData.timezone).split(' ')[0]}
            </span>
            <span className="flex flex-col items-center">
              <Sunset className="w-3 h-3 mb-0.5 text-rose-500" />
              {formatTime(sys.sunset, weatherData.timezone).split(' ')[0]}
            </span>
          </div>
        </div>

        <div className="text-center text-[10px] text-secondary mt-1">
          {now < sunrise ? 'Dawn approaching' : now > sunset ? 'Dusk settled' : 'Sun is currently above the horizon'}
        </div>
      </GlassCard>

      {/* Humidity Card */}
      <GlassCard className="p-6 flex flex-col justify-between h-[200px]">
        <div className="flex items-center gap-2 text-secondary">
          <Droplets className="w-5 h-5 text-indigo-500" />
          <h4 className="font-semibold text-sm">Humidity</h4>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-3xl font-bold font-display">
              {main.humidity}%
            </div>
            <p className="text-xs text-secondary mt-1">
              The dew point is {Math.round(main.temp - (100 - main.humidity) / 5)}° right now.
            </p>
          </div>

          {/* Circular Ring Gauge */}
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg viewBox="0 0 60 60" className="w-full h-full transform -rotate-90">
              <circle cx="30" cy="30" r={radius} fill="transparent" className="gauge-track" strokeWidth="4" />
              <circle 
                cx="30" 
                cy="30" 
                r={radius} 
                fill="transparent" 
                stroke="var(--accent)" 
                strokeWidth="4"
                strokeDasharray={circumference}
                strokeDashoffset={humidityOffset}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <span className="absolute text-xs font-bold font-display">{main.humidity}%</span>
          </div>
        </div>

        <p className="text-[11px] text-secondary font-medium">
          {main.humidity > 60 ? 'Humid air conditions' : main.humidity < 30 ? 'Dry air environment' : 'Comfortable moisture levels'}
        </p>
      </GlassCard>

      {/* Visibility Card */}
      <GlassCard className="p-6 flex flex-col justify-between h-[200px]">
        <div className="flex items-center gap-2 text-secondary">
          <Eye className="w-5 h-5 text-indigo-500" />
          <h4 className="font-semibold text-sm">Visibility</h4>
        </div>

        <div className="my-2">
          <div className="text-3xl font-bold font-display">
            {(visibility / 1000).toFixed(1)} <span className="text-sm font-normal text-secondary">km</span>
          </div>
          <p className="text-xs text-secondary mt-1">
            {visibility >= 10000 ? 'Perfect visual clearance.' : 'Haze or mist is affecting visual range.'}
          </p>
        </div>

        {/* Horizontal Track for Visibility */}
        <div className="w-full">
          <div className="h-1.5 rounded-full w-full bg-black/5 dark:bg-white/10 relative overflow-hidden">
            <div 
              className="absolute h-full rounded-full bg-accent"
              style={{ width: `${Math.min((visibility / 10000) * 100, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[9px] text-secondary mt-1 font-semibold uppercase">
            <span>0 km</span>
            <span>10 km</span>
          </div>
        </div>
      </GlassCard>

      {/* Pressure Card */}
      <GlassCard className="p-6 flex flex-col justify-between h-[200px]">
        <div className="flex items-center gap-2 text-secondary">
          <Gauge className="w-5 h-5 text-indigo-500" />
          <h4 className="font-semibold text-sm">Air Pressure</h4>
        </div>

        <div className="my-2">
          <div className="text-3xl font-bold font-display">
            {main.pressure} <span className="text-sm font-normal text-secondary">hPa</span>
          </div>
          <p className="text-xs text-secondary mt-1">
            {main.pressure > 1013 ? 'High pressure system.' : main.pressure < 1013 ? 'Low pressure system.' : 'Normal atmospheric balance.'}
          </p>
        </div>

        {/* Horizontal Gauge Slider representing hPa ranges 950 - 1050 */}
        <div className="w-full">
          <div className="h-1.5 rounded-full w-full bg-black/5 dark:bg-white/10 relative">
            <div 
              className="absolute w-3 h-3 -top-[3px] rounded-full bg-accent border border-white shadow-sm"
              style={{ left: `${Math.max(0, Math.min(100, ((main.pressure - 950) / 100) * 100))}%` }}
            />
          </div>
          <div className="flex justify-between text-[9px] text-secondary mt-1.5 font-semibold uppercase">
            <span>950 hPa</span>
            <span>1050 hPa</span>
          </div>
        </div>
      </GlassCard>

    </div>
  );
};



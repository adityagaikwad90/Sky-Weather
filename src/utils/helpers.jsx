import React from 'react';
import { Sun, Cloud, CloudRain, CloudLightning, CloudSnow, CloudFog, Moon } from 'lucide-react';

export const getWeatherIcon = (code, isDay = true, className = "w-12 h-12") => {
  // OpenWeatherMap condition codes
  if (code >= 200 && code < 300) return <CloudLightning className={className} />;
  if (code >= 300 && code < 600) return <CloudRain className={className} />;
  if (code >= 600 && code < 700) return <CloudSnow className={className} />;
  if (code >= 700 && code < 800) return <CloudFog className={className} />;
  if (code === 800) return isDay ? <Sun className={`text-yellow-400 ${className}`} /> : <Moon className={`text-indigo-400 ${className}`} />;
  if (code > 800) return <Cloud className={`text-gray-400 ${className}`} />;
  return <Sun className={className} />;
};

export const formatTime = (unixTimestamp, timezoneOffset = 0) => {
  const date = new Date((unixTimestamp + timezoneOffset) * 1000);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'UTC' });
};

export const formatDate = (unixTimestamp) => {
  const date = new Date(unixTimestamp * 1000);
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

export const getAqiLevel = (aqi) => {
  switch (aqi) {
    case 1: return { label: 'Good', color: 'text-green-500' };
    case 2: return { label: 'Fair', color: 'text-yellow-500' };
    case 3: return { label: 'Moderate', color: 'text-orange-500' };
    case 4: return { label: 'Poor', color: 'text-red-500' };
    case 5: return { label: 'Very Poor', color: 'text-purple-500' };
    default: return { label: 'Unknown', color: 'text-gray-500' };
  }
};

export const generateSmartRecommendation = (weatherCode, temp) => {
  if (weatherCode >= 200 && weatherCode < 600) return "Carry an umbrella, rain expected today.";
  if (weatherCode >= 600 && weatherCode < 700) return "Bundle up, snow is falling!";
  if (temp > 30) return "High temperatures today. Stay hydrated and wear sunscreen.";
  if (temp < 10) return "It's chilly outside. Wear a warm jacket.";
  if (weatherCode === 800) return "Clear skies! Perfect day for outdoor activities.";
  return "Expect typical conditions today.";
};

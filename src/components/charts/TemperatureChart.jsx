import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { GlassCard } from '../ui/GlassCard';
import { useWeather } from '../../context/WeatherContext';
import { formatTime } from '../../utils/helpers';

export const TemperatureChart = () => {
  const { forecastData } = useWeather();
  if (!forecastData) return null;

  // Use the next 24 hours
  const chartData = forecastData.list.slice(0, 8).map(item => ({
    time: formatTime(item.dt, forecastData.city.timezone).split(' ')[0],
    temp: Math.round(item.main.temp),
  }));

  return (
    <GlassCard className="p-6 h-[300px]">
      <h3 className="text-xl font-bold mb-6">Temperature Trend</h3>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" tick={{fill: 'var(--secondary)'}} axisLine={false} tickLine={false} />
            <YAxis stroke="rgba(255,255,255,0.5)" tick={{fill: 'var(--secondary)'}} axisLine={false} tickLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#fff' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="temp" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTemp)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};

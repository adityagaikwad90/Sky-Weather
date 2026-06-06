import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { GlassCard } from '../ui/GlassCard';
import { useWeather } from '../../context/WeatherContext';
import { formatTime } from '../../utils/helpers';

export const TemperatureChart = () => {
  const { forecastData } = useWeather();
  if (!forecastData) return null;

  // Use the next 24 hours
  const chartData = forecastData.list.slice(0, 8).map(item => {
    const formatted = formatTime(item.dt, forecastData.city.timezone);
    return {
      time: formatted.split(' ')[0] + ' ' + formatted.split(' ')[1],
      temp: Math.round(item.main.temp),
    };
  });

  return (
    <GlassCard className="p-6 h-[300px]">
      <h3 className="text-sm font-bold font-display text-secondary tracking-widest uppercase mb-4">Temperature Trend</h3>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="currentColor" 
              className="text-secondary/60 text-[10px] font-medium" 
              axisLine={false} 
              tickLine={false} 
            />
            <YAxis 
              stroke="currentColor" 
              className="text-secondary/60 text-[10px] font-medium" 
              axisLine={false} 
              tickLine={false} 
              domain={['auto', 'auto']}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(15, 23, 42, 0.75)', 
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.1)', 
                borderRadius: '16px', 
                boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
                color: '#fff',
                fontSize: '11px',
                fontWeight: '600',
                fontFamily: 'Inter, sans-serif'
              }}
              itemStyle={{ color: '#fff' }}
              labelStyle={{ color: 'rgba(255,255,255,0.5)', marginBottom: '4px', fontSize: '9px', textTransform: 'uppercase', tracking: '0.05em' }}
            />
            <Area 
              type="monotone" 
              dataKey="temp" 
              stroke="var(--accent)" 
              strokeWidth={2.5}
              fillOpacity={1} 
              fill="url(#colorTemp)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};

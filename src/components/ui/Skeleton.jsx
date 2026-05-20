import React from 'react';
import { cn } from './GlassCard';

export const Skeleton = ({ className, ...props }) => {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-black/10 dark:bg-white/10",
        className
      )}
      {...props}
    />
  );
};

export const WeatherSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mx-auto p-4">
      {/* Current Weather Skeleton */}
      <div className="glass-panel col-span-1 md:col-span-1 h-[400px] flex flex-col items-center justify-center space-y-4">
        <Skeleton className="h-32 w-32 rounded-full" />
        <Skeleton className="h-12 w-48" />
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-8 w-40" />
      </div>

      {/* Highlights/Details Skeleton */}
      <div className="col-span-1 md:col-span-2 grid grid-cols-2 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="glass-panel h-40 flex flex-col justify-between p-4">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-12 w-20" />
            <Skeleton className="h-4 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
};

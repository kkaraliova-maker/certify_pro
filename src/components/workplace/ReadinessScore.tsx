'use client';

import { TrendingUp } from 'lucide-react';
import { RadialBar, RadialBarChart, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const score = 82;
const passLikelihood = 91;

export function ReadinessScore() {
  return (
    <div className="space-y-4">
      <div className="relative flex justify-center items-center h-48">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            innerRadius="65%"
            outerRadius="100%"
            data={[{ value: score }]}
            startAngle={180}
            endAngle={-180}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 100]}
              angleAxisId={0}
              tick={false}
            />
            <RadialBar
              background
              dataKey="value"
              cornerRadius={15}
              fill="hsl(var(--primary))"
            />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute flex flex-col items-center">
          <span className="text-5xl font-bold tracking-tight">{score}</span>
          <span className="text-sm text-muted-foreground mt-1">Readiness</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Predicted Pass Likelihood
        </p>
        <div className="flex items-center justify-center gap-1">
          <span className="text-lg font-semibold">{passLikelihood}%</span>
          <TrendingUp className="h-4 w-4 text-green-500" />
        </div>
      </div>
    </div>
  );
}

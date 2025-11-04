'use client';

import {
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  PolarAngleAxis,
} from 'recharts';

const skillsData = [
  { name: 'Leadership', value: 78, fill: 'hsl(var(--primary))' },
  { name: 'Communication', value: 46, fill: 'hsl(var(--secondary))' },
  { name: 'Presentation', value: 32, fill: 'hsl(var(--secondary))' },
  { name: 'Emotional Intelligence', value: 27, fill: 'hsl(var(--secondary))' },
  { name: 'Providing feedback', value: 56, fill: 'hsl(var(--secondary))' },
];

const totalPoints = 76;

export function SkillsChart() {
  return (
    <div className="space-y-4">
      <div className="relative flex justify-center items-center h-48">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            innerRadius="60%"
            outerRadius="100%"
            data={[{ value: totalPoints }]}
            startAngle={180}
            endAngle={0}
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
              cornerRadius={10}
              fill="hsl(var(--primary))"
            />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-bold">{totalPoints}</span>
            <span className="text-sm text-muted-foreground">points</span>
        </div>
      </div>
      <div className="space-y-2">
        {skillsData.map((skill) => (
          <div key={skill.name} className="flex justify-between items-center text-sm">
            <span>{skill.name}</span>
            <span className="font-semibold">{skill.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

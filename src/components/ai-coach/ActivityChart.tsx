'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const data = [
  { name: 'Mon', value: 3 },
  { name: 'Tue', value: 4 },
  { name: 'Wed', value: 6 },
  { name: 'Thu', value: 2 },
  { name: 'Fri', value: 4.5 },
  { name: 'Sat', value: 3.5 },
  { name: 'Sun', value: 5 },
];

export function ActivityChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          domain={[0, 10]}
          tickFormatter={(value) => `${value}`}
        />
        <Bar
          dataKey="value"
          radius={[4, 4, 0, 0]}
          barSize={20}
        >
            {data.map((entry, index) => (
                <rect key={`bar-${index}`} fill={entry.name === 'Thu' ? 'hsl(var(--primary))' : 'hsl(var(--secondary))'} x={index * 20} y={10} width={20} height={10} />
            ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

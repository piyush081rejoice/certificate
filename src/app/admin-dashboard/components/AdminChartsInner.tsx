'use client';
import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const dailyData = [
  { day: '13 May', birth: 18, death: 9, total: 27 },
  { day: '14 May', birth: 22, death: 11, total: 33 },
  { day: '15 May', birth: 14, death: 7, total: 21 },
  { day: '16 May', birth: 8, death: 4, total: 12 },
  { day: '17 May', birth: 9, death: 5, total: 14 },
  { day: '18 May', birth: 25, death: 13, total: 38 },
  { day: '19 May', birth: 31, death: 16, total: 47 },
  { day: '20 May', birth: 28, death: 14, total: 42 },
  { day: '21 May', birth: 19, death: 10, total: 29 },
  { day: '22 May', birth: 27, death: 16, total: 43 },
];

const typeData = [
  { name: 'Birth — Approved', value: 312, color: 'var(--primary)' },
  { name: 'Death — Approved', value: 187, color: '#64748b' },
  { name: 'Birth — Pending', value: 24, color: '#f59e0b' },
  { name: 'Death — Pending', value: 14, color: '#dc2626' },
];

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-border rounded-lg shadow-card-hover p-3 text-xs">
      <p className="font-700 text-foreground mb-2">{label}</p>
      {payload.map((p, i) => (
        <div key={`tt-${i}`} className="flex items-center gap-2 mb-1">
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: p.color }}
          />
          <span className="text-muted-foreground">{p.name}:</span>
          <span className="font-700 text-foreground tabular-nums">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const PieTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { name: string; value: number }[];
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-border rounded-lg shadow-card-hover p-3 text-xs">
      <p className="font-700 text-foreground">{payload[0].name}</p>
      <p className="text-muted-foreground mt-1">
        Count: <span className="font-700 text-foreground tabular-nums">{payload[0].value}</span>
      </p>
    </div>
  );
};

export default function AdminChartsInner() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Daily volume trend */}
      <div className="lg:col-span-2 section-card shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-700 text-foreground">Daily Application Volume</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Birth and Death registrations — last 10 days
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded-full bg-primary inline-block" />
              Birth
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded-full bg-slate-400 inline-block" />
              Death
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={dailyData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="birthGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2} />
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="deathGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#64748b" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="birth"
              name="Birth"
              stroke="var(--primary)"
              strokeWidth={2}
              fill="url(#birthGrad)"
            />
            <Area
              type="monotone"
              dataKey="death"
              name="Death"
              stroke="#64748b"
              strokeWidth={2}
              fill="url(#deathGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Type split pie */}
      <div className="section-card shadow-card">
        <div className="mb-4">
          <h3 className="text-base font-700 text-foreground">Status Breakdown</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Current month — all applications</p>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={typeData}
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={72}
              paddingAngle={3}
              dataKey="value"
            >
              {typeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<PieTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-col gap-1.5 mt-2">
          {typeData.map((item, i) => (
            <div key={`legend-${i}`} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-muted-foreground">{item.name}</span>
              </div>
              <span className="font-700 tabular-nums text-foreground">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

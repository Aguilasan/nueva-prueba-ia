"use client";

import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface EquityChartProps {
  data: { date: string; pnl: number }[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
};

export const EquityChart: React.FC<EquityChartProps> = ({ data }) => {
  return (
    <div className="bg-card border border-slate-dark rounded-3xl p-8 h-[450px]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white uppercase">Curva de Capital (Equity Curve)</h2>
          <p className="text-xs font-medium text-slate-500 uppercase mt-1">Rendimiento acumulado histórico</p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_8px_rgba(0,255,0,0.5)]"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Acumulado</span>
          </div>
        </div>
      </div>
      
      <div className="h-full w-full">
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPnl" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00ff00" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00ff00" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2A2A2A" />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }}
              minTickGap={50}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 10 }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1E1E1E', 
                border: '1px solid #2A2A2A', 
                borderRadius: '12px',
                padding: '12px'
              }}
              itemStyle={{ color: '#00ff00', fontWeight: 'bold' }}
              labelStyle={{ color: '#64748b', marginBottom: '4px', fontSize: '10px' }}
              formatter={(value: number) => [formatCurrency(value), 'Cumulative PnL']}
            />
            <Area 
              type="monotone" 
              dataKey="pnl" 
              stroke="#00ff00" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorPnl)" 
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

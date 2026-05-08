"use client";

import React from 'react';
import { 
  BarChart3, 
  Target, 
  Percent, 
  TrendingUp, 
  TrendingDown 
} from 'lucide-react';

interface KPICardsProps {
  totalTrades: number;
  winRate: number;
  profitFactor: number;
  netProfit: number;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

export const KPICards: React.FC<KPICardsProps> = ({ 
  totalTrades, 
  winRate, 
  profitFactor, 
  netProfit 
}) => {
  const cards = [
    {
      label: "Total Trades",
      value: totalTrades,
      icon: <BarChart3 className="text-blue-400" />,
      sub: "Operaciones cerradas"
    },
    {
      label: "Win Rate",
      value: `${winRate.toFixed(1)}%`,
      icon: <Percent className="text-neon-green" />,
      sub: "Eficiencia de ejecución"
    },
    {
      label: "Profit Factor",
      value: profitFactor.toFixed(2),
      icon: <Target className="text-amber-400" />,
      sub: "Ratio Beneficio/Riesgo"
    },
    {
      label: "Net Profit",
      value: formatCurrency(netProfit),
      icon: netProfit >= 0 ? <TrendingUp className="text-neon-green" /> : <TrendingDown className="text-neon-red" />,
      sub: "Resultado total neto",
      accent: netProfit >= 0 ? "text-neon-green" : "text-neon-red"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, idx) => (
        <div key={idx} className="bg-card border border-slate-dark rounded-2xl p-6 hover:border-white/20 transition-all duration-300 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-background rounded-xl border border-slate-dark group-hover:scale-110 transition-transform">
              {card.icon}
            </div>
            <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{card.label}</span>
          </div>
          <div className="space-y-1">
            <h3 className={`text-2xl font-black tracking-tight ${card.accent || "text-white"}`}>
              {card.value}
            </h3>
            <p className="text-xs font-medium text-slate-500 uppercase">{card.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

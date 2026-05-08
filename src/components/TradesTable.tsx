"use client";

import React, { useState } from 'react';
import { NinjaTrade } from '@/lib/parser';
import { Search, Filter } from 'lucide-react';
import { format } from 'date-fns';

interface TradesTableProps {
  trades: NinjaTrade[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

export const TradesTable: React.FC<TradesTableProps> = ({ trades }) => {
  const [filterInstrument, setFilterInstrument] = useState('');
  const [filterAccount, setFilterAccount] = useState('');

  const filteredTrades = trades.filter(t => 
    t.Instrumento.toLowerCase().includes(filterInstrument.toLowerCase()) &&
    t.Cuenta.toLowerCase().includes(filterAccount.toLowerCase())
  );

  return (
    <div className="bg-card border border-slate-dark rounded-3xl overflow-hidden">
      <div className="p-8 border-b border-slate-dark flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white uppercase">Historial de Operaciones</h2>
          <p className="text-xs font-medium text-slate-500 uppercase mt-1">Detalle de ejecución y PnL por trade</p>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Instrumento..."
              value={filterInstrument}
              onChange={(e) => setFilterInstrument(e.target.value)}
              className="bg-background border border-slate-dark rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-neon-green/50 w-full md:w-48 transition-all"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Cuenta..."
              value={filterAccount}
              onChange={(e) => setFilterAccount(e.target.value)}
              className="bg-background border border-slate-dark rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-neon-green/50 w-full md:w-48 transition-all"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-background/50 border-b border-slate-dark">
            <tr>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">Instrumento</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">Cuenta</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">Entrada</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">Salida</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest text-right">Ganancias</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest text-right">Fecha</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-dark">
            {filteredTrades.map((trade, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4 text-sm font-bold text-white">{trade.Instrumento}</td>
                <td className="px-6 py-4 text-xs font-medium text-slate-400">{trade.Cuenta}</td>
                <td className="px-6 py-4 text-xs font-mono text-slate-400">{trade['Precio de entrada'].toFixed(2)}</td>
                <td className="px-6 py-4 text-xs font-mono text-slate-400">{trade['Precio de salida'].toFixed(2)}</td>
                <td className={`px-6 py-4 text-sm font-black text-right ${trade.Ganancias >= 0 ? 'text-neon-green' : 'text-neon-red'}`}>
                  {formatCurrency(trade.Ganancias)}
                </td>
                <td className="px-6 py-4 text-[10px] font-medium text-slate-500 text-right uppercase">
                  {format(trade['Tiempo de salida'], 'MMM dd, HH:mm')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

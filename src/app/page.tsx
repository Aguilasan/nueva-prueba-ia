"use client";

import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { 
  TrendingUp, 
  ShieldCheck, 
  ArrowDownCircle, 
  DollarSign, 
  Info 
} from 'lucide-react';
import { calculateFiscalProjection, FiscalProjection } from '@/lib/calculator';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export default function DashboardPage() {
  const [ingresos, setIngresos] = useState(500000000);
  const [egresos, setEgresos] = useState(350000000);
  const [projection, setProjection] = useState<FiscalProjection | null>(null);

  useEffect(() => {
    setProjection(calculateFiscalProjection(ingresos, egresos));
  }, [ingresos, egresos]);

  if (!projection) return null;

  const chartData = [
    {
      name: 'Régimen Ordinario',
      impuesto: projection.impuestoOrdinario,
      color: '#94a3b8',
    },
    {
      name: 'Régimen Especial (RTE)',
      impuesto: projection.impuestoRTE,
      color: '#003366',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Corporativo */}
      <header className="bg-navy text-white py-6 shadow-lg">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg">
              <ShieldCheck className="text-navy w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Dashboard Fiscal ESAL</h1>
              <p className="text-blue-200 text-sm font-medium">Proyección Régimen Tributario Especial</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-navy-light px-4 py-2 rounded-full border border-blue-400/30">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold uppercase tracking-wider">Optimización Fiscal 2024</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controles y Sliders */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-bold text-navy mb-8 flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Variables Financieras
              </h2>
              
              <div className="space-y-10">
                {/* Ingresos Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="text-sm font-bold text-slate-600 uppercase tracking-tight">Ingresos Totales</label>
                    <span className="text-lg font-black text-navy">{formatCurrency(ingresos)}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="1000000000" 
                    step="1000000" 
                    value={ingresos}
                    onChange={(e) => setIngresos(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-navy"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase">
                    <span>$0</span>
                    <span>$1.000M</span>
                  </div>
                </div>

                {/* Egresos Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="text-sm font-bold text-slate-600 uppercase tracking-tight">Egresos Procedentes</label>
                    <span className="text-lg font-black text-red-600">{formatCurrency(egresos)}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="1000000000" 
                    step="1000000" 
                    value={egresos}
                    onChange={(e) => setEgresos(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-navy"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase">
                    <span>$0</span>
                    <span>$1.000M</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-4 bg-blue-50 rounded-xl border border-blue-100 flex gap-3">
                <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-xs text-blue-700 leading-relaxed font-medium">
                  Los egresos deben estar directamente relacionados con el objeto social para ser procedentes en el RTE.
                </p>
              </div>
            </div>
          </div>

          {/* Visualización y Resultados */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Tarjetas de Resumen */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-navy">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Excedente Neto</p>
                <h3 className="text-2xl font-black text-navy">{formatCurrency(projection.excedente)}</h3>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-indigo-500">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Impuesto RTE (20%)</p>
                <h3 className="text-2xl font-black text-indigo-600">{formatCurrency(projection.impuestoRTE)}</h3>
              </div>

              <div className="bg-emerald-600 p-6 rounded-2xl shadow-lg text-white">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-emerald-100 text-xs font-bold uppercase tracking-widest">Ahorro Fiscal</p>
                  <ArrowDownCircle className="w-5 h-5 text-emerald-200" />
                </div>
                <h3 className="text-2xl font-black">{formatCurrency(projection.ahorroFiscal)}</h3>
                <p className="text-[10px] text-emerald-100 mt-2 font-bold uppercase tracking-tighter">Comparado vs Ordinario (35%)</p>
              </div>
            </div>

            {/* Gráfico */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-bold text-navy mb-8 flex items-center gap-2">
                Comparativa de Carga Tributaria
              </h2>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 40, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 10 }}
                      tickFormatter={(value) => `$${value/1000000}M`}
                    />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ 
                        borderRadius: '12px', 
                        border: 'none', 
                        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                        padding: '12px'
                      }}
                      formatter={(value: number) => [formatCurrency(value), 'Impuesto']}
                    />
                    <Bar dataKey="impuesto" radius={[10, 10, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Footer Informativo */}
            <div className="bg-slate-800 p-6 rounded-2xl text-slate-300">
              <div className="flex gap-4">
                <div className="bg-slate-700 p-3 rounded-xl">
                  <ShieldCheck className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Estado de Permanencia RTE</h4>
                  <p className="text-sm leading-relaxed mt-1">
                    Para mantener la tarifa del 20%, la entidad debe realizar el proceso de actualización anual de permanencia ante la DIAN y demostrar que el excedente se destina a actividades meritorias.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="container mx-auto px-6 py-8 text-center text-slate-400 text-xs font-bold uppercase tracking-widest border-t border-slate-200 mt-10">
        Simulador de Optimización Fiscal ESAL &copy; 2026 | Desarrollado por Antigravity
      </footer>
    </div>
  );
}

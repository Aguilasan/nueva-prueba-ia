"use client";

import React, { useState } from 'react';
import { FileUpload } from '@/components/FileUpload';
import { KPICards } from '@/components/KPICards';
import { EquityChart } from '@/components/EquityChart';
import { TradesTable } from '@/components/TradesTable';
import { parseNinjaTraderCSV, TradingStats } from '@/lib/parser';
import { LayoutDashboard, LogOut, RefreshCcw } from 'lucide-react';

export default function Home() {
  const [stats, setStats] = useState<TradingStats | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileSelect = async (file: File) => {
    setLoading(true);
    try {
      const parsedStats = await parseNinjaTraderCSV(file);
      setStats(parsedStats);
    } catch (error) {
      console.error("Error parsing CSV:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetStats = () => setStats(null);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-neon-green/30 selection:text-neon-green">
      {/* Navigation */}
      <nav className="border-b border-slate-dark bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-neon-green rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,255,0,0.3)]">
              <LayoutDashboard className="text-black w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter uppercase italic">NinjaTerminal</h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">Quantum Analytical v1.0</p>
            </div>
          </div>
          
          {stats && (
            <button 
              onClick={resetStats}
              className="flex items-center gap-2 px-4 py-2 bg-slate-dark/50 hover:bg-slate-dark border border-white/5 rounded-xl transition-all text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white"
            >
              <RefreshCcw size={14} />
              Reset Data
            </button>
          )}
        </div>
      </nav>

      <main className="max-w-[1400px] mx-auto px-6 py-12">
        {!stats ? (
          <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-black tracking-tighter uppercase italic text-white drop-shadow-2xl">
                Trade Better. <span className="text-neon-green">Analyze Faster.</span>
              </h2>
              <p className="text-slate-500 text-lg max-w-xl mx-auto font-medium">
                Carga tu reporte de NinjaTrader 8 y obtén análisis institucional instantáneo de tu rendimiento operativo.
              </p>
            </div>
            
            <FileUpload onFileSelect={handleFileSelect} />
            
            {loading && (
              <div className="flex items-center gap-3 text-neon-green font-black uppercase tracking-[0.2em] animate-pulse italic">
                <RefreshCcw className="animate-spin" size={18} />
                Procesando Datos Cuánticos...
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-10 animate-in fade-in duration-1000">
            {/* KPI Section */}
            <KPICards 
              totalTrades={stats.totalTrades}
              winRate={stats.winRate}
              profitFactor={stats.profitFactor}
              netProfit={stats.netProfit}
            />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-1 gap-10">
              <EquityChart data={stats.equityCurve} />
              <TradesTable trades={stats.trades} />
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-[1400px] mx-auto px-6 py-12 border-t border-slate-dark text-center">
        <p className="text-[10px] font-black uppercase text-slate-600 tracking-[0.3em]">
          Institutional Grade Trading Dashboard &copy; 2026 | Antigravity AI Powered
        </p>
      </footer>
    </div>
  );
}

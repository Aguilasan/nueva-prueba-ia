import { parse } from 'papaparse';
import { format, parse as parseDate } from 'date-fns';

export interface NinjaTrade {
  Instrumento: string;
  Cuenta: string;
  Estrategia: string;
  'Precio de entrada': number;
  'Precio de salida': number;
  Ganancias: number;
  'Tiempo de salida': Date;
}

export interface TradingStats {
  totalTrades: number;
  winRate: number;
  profitFactor: number;
  netProfit: number;
  equityCurve: { date: string; pnl: number }[];
  trades: NinjaTrade[];
}

export const parseNinjaTraderCSV = (file: File): Promise<TradingStats> => {
  return new Promise((resolve, reject) => {
    parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const rawData = results.data as any[];
        let cumulativePnl = 0;
        const processedTrades: NinjaTrade[] = [];
        let grossProfit = 0;
        let grossLoss = 0;
        let winners = 0;

        rawData.forEach((row) => {
          // Parse Ganancias: Handle "$382.50" and "($382.50)"
          let pnlStr = row['Ganancias'] || '0';
          let pnl = 0;
          
          if (pnlStr.includes('(')) {
            pnl = -parseFloat(pnlStr.replace(/[()$,]/g, ''));
          } else {
            pnl = parseFloat(pnlStr.replace(/[$,]/g, ''));
          }

          if (isNaN(pnl)) pnl = 0;

          // Parse Dates: "Tiempo de salida"
          // NinjaTrader export format can vary, usually "MM/dd/yyyy HH:mm:ss"
          let exitTime;
          try {
            exitTime = new Date(row['Tiempo de salida']);
          } catch (e) {
            exitTime = new Date();
          }

          const trade: NinjaTrade = {
            Instrumento: row['Instrumento'] || 'N/A',
            Cuenta: row['Cuenta'] || 'N/A',
            Estrategia: row['Estrategia'] || 'N/A',
            'Precio de entrada': parseFloat(row['Precio de entrada']) || 0,
            'Precio de salida': parseFloat(row['Precio de salida']) || 0,
            Ganancias: pnl,
            'Tiempo de salida': exitTime,
          };

          processedTrades.push(trade);

          // Stats calculation
          if (pnl > 0) {
            grossProfit += pnl;
            winners++;
          } else {
            grossLoss += Math.abs(pnl);
          }
        });

        // Sort trades by date
        processedTrades.sort((a, b) => a['Tiempo de salida'].getTime() - b['Tiempo de salida'].getTime());

        const equityCurve = processedTrades.map((t) => {
          cumulativePnl += t.Ganancias;
          return {
            date: format(t['Tiempo de salida'], 'yyyy-MM-dd HH:mm'),
            pnl: cumulativePnl,
          };
        });

        resolve({
          totalTrades: processedTrades.length,
          winRate: (winners / processedTrades.length) * 100 || 0,
          profitFactor: grossLoss === 0 ? grossProfit : grossProfit / grossLoss,
          netProfit: cumulativePnl,
          equityCurve,
          trades: processedTrades.reverse(), // Show latest first in table
        });
      },
      error: (error) => reject(error),
    });
  });
};

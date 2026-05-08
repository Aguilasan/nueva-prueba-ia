export interface FiscalProjection {
  ingresos: number;
  egresos: number;
  excedente: number;
  impuestoOrdinario: number; // 35%
  impuestoRTE: number;      // 20%
  ahorroFiscal: number;
}

export function calculateFiscalProjection(ingresos: number, egresos: number): FiscalProjection {
  const excedente = Math.max(0, ingresos - egresos);
  const impuestoOrdinario = excedente * 0.35;
  const impuestoRTE = excedente * 0.20;
  const ahorroFiscal = impuestoOrdinario - impuestoRTE;

  return {
    ingresos,
    egresos,
    excedente,
    impuestoOrdinario,
    impuestoRTE,
    ahorroFiscal,
  };
}

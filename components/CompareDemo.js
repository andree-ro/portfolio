'use client';

import { useEffect, useRef, useState } from 'react';

// Las mismas seis ventas, vistas en una hoja de cálculo y en un sistema.
const rows = [
  { sheet: ['8:15', 'consulta', 'efectivo', '250'], app: ['08:15', 'Consulta general', 'Efectivo', 'Q 250.00'] },
  { sheet: ['9am', 'ULTRASONIDO', 'tarj.', 'Q400'], app: ['09:00', 'Ultrasonido', 'Tarjeta', 'Q 400.00'], mark: true },
  { sheet: ['9.40', 'medicinas (ver cuaderno)', 'Efect', '185,00'], app: ['09:40', 'Medicamentos', 'Efectivo', 'Q 185.00'] },
  { sheet: ['', 'laboratorio', 'transf??', '#¡VALOR!'], app: ['10:30', 'Laboratorio', 'Transferencia', 'Q 320.00'], bad: true },
  { sheet: ['11:05', 'Curacion', 'efectivo', '150'], app: ['11:05', 'Curación', 'Efectivo', 'Q 150.00'] },
  { sheet: ['11:50', 'consulta 2', 'TARJETA', '275'], app: ['11:50', 'Consulta de control', 'Tarjeta', 'Q 275.00'] },
];
const notes = ['', 'NO BORRAR!!', '', 'preguntar a Ana', '', 'ya cobrado?', '', ''];
const menu = ['Caja', 'Ventas', 'Inventario', 'Turnos', 'Pacientes', 'Bancos', 'Reportes'];

const START = 84;
const REST = 47;

export default function CompareDemo() {
  const [pos, setPos] = useState(START);
  const touched = useRef(false);

  // Un solo movimiento al cargar, para mostrar que la línea se arrastra.
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame;
    let begin;
    const step = (now) => {
      if (touched.current) return;
      begin ??= now + 500;
      const t = still ? 1 : Math.min(1, Math.max(0, (now - begin) / 1500));
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      setPos(START + (REST - START) * eased);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div>
      <div className="demo" style={{ '--pos': `${pos}%` }}>
        {/* Sistema */}
        <div className="demo-layer" aria-hidden="true">
          <div className="demo-top bg-grafito text-white justify-between">
            <span />
            <span className="text-ambar font-bold">Tu sistema</span>
          </div>
          <div className="demo-side bg-[#eef0f2] p-2">
            {menu.map((item, i) => (
              <div
                key={item}
                className={`px-3 h-10 flex items-center ${i === 0 ? 'bg-ambar font-bold' : 'text-[#565d68]'}`}
              >
                {item}
              </div>
            ))}
          </div>
          <div>
            <div className="demo-row text-[#565d68] border-b border-[#cdd1d7]">
              <span>Hora</span><span>Recibo</span><span>Pago</span><span>Concepto</span><span className="text-right">Monto</span>
            </div>
            {rows.map((r, i) => (
              <div key={r.app[0]} className="demo-row border-b border-[#e6e8eb] tabular-nums">
                <span className="text-[#565d68]">{r.app[0]}</span>
                <span className="text-[#565d68]">A-{1041 + i}</span>
                <span>{r.app[2]}</span>
                <span className="font-medium">{r.app[1]}</span>
                <span className="text-right font-medium">{r.app[3]}</span>
              </div>
            ))}
            <div className="demo-row bg-grafito text-white font-bold tabular-nums">
              <span /><span /><span /><span>Total del día</span><span className="text-right text-ambar">Q 1,580.00</span>
            </div>
          </div>
        </div>

        {/* Hoja de cálculo */}
        <div className="demo-layer demo-sheet" aria-hidden="true">
          <div className="demo-top bg-[#e4e6e7] border-b border-[#cdd0d1] whitespace-nowrap">
            caja_FINAL_v3 (2).xlsx
          </div>
          <div className="demo-side">
            {notes.map((n, i) => (
              <div key={i} className={`demo-note ${n === 'NO BORRAR!!' ? 'bg-[#ffef9c] font-bold' : 'text-[#5f6668]'}`}>{n}</div>
            ))}
          </div>
          <div>
            <div className="demo-row font-bold bg-[#f3f4f4]">
              <span>que fue</span><span>monto</span><span>pago</span><span>hora</span>
            </div>
            {rows.map((r, i) => (
              <div key={i} className={`demo-row ${r.mark ? 'bg-[#ffef9c]' : ''}`}>
                <span>{r.sheet[1]}</span>
                <span className={r.bad ? 'text-pecho font-bold' : i % 2 ? '' : 'text-right'}>{r.sheet[3]}</span>
                <span>{r.sheet[2]}</span>
                <span>{r.sheet[0]}</span>
              </div>
            ))}
            <div className="demo-row font-bold">
              <span>TOTAL (revisar)</span><span className="text-pecho">#¡REF!</span><span /><span />
            </div>
          </div>
        </div>

        <input
          type="range"
          className="demo-range"
          min="0"
          max="100"
          value={Math.round(pos)}
          aria-label="Comparar la hoja de Excel con el sistema"
          aria-valuetext={`${Math.round(pos)}% hoja de Excel, ${100 - Math.round(pos)}% sistema`}
          onChange={(e) => {
            touched.current = true;
            setPos(Number(e.target.value));
          }}
        />
        <div className="demo-handle">
          <div className="demo-grip">
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 2 1.5 7 6 12M16 2l4.5 5L16 12" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

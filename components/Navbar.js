'use client';

import { useState } from 'react';
import { business } from '@/lib/data';
import { whatsappUrl } from '@/lib/whatsapp';
import { Monogram } from '@/components/Circuit';

const links = [
  ['Servicios', '#servicios'],
  ['Cómo funciona', '#proceso'],
  ['Contacto', '#contacto'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-grafito border-b-2 border-traza">
      <nav aria-label="Principal" className="wrap flex items-center justify-between gap-6 h-[4.25rem]">
        <a href="#top" className="flex items-center gap-3 font-bold text-lg whitespace-nowrap">
          <Monogram className="h-9 w-auto" />
          {business.shortName}
        </a>

        <ul className="hidden lg:flex gap-8 font-semibold">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="py-2 hover:text-ambar">{label}</a>
            </li>
          ))}
        </ul>

        <a
          href={whatsappUrl('Hola Ing. Robles, vi su página y quiero información.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Escribir por WhatsApp al ${business.phone}`}
          className="hidden lg:block text-xl font-bold text-ambar hover:text-white"
        >
          {business.phone}
        </a>

        <button
          type="button"
          className="lg:hidden min-h-11 px-3 -mr-3 font-bold text-ambar"
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Cerrar' : 'Menú'}
        </button>
      </nav>

      <ul id="menu-movil" hidden={!open} className="lg:hidden wrap pb-4">
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href} onClick={() => setOpen(false)} className="block py-3 text-lg font-semibold border-t border-traza">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}

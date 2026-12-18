'use client';

import { useEffect, useState } from 'react';
import { business, services } from '@/lib/data';
import { whatsappUrl } from '@/lib/whatsapp';

const unsure = 'Todavía no estoy seguro';

export default function Contact() {
  const [service, setService] = useState(unsure);

  // "Pedir cotización" en un servicio lo deja elegido aquí.
  useEffect(() => {
    const pick = (e) => setService(e.detail);
    window.addEventListener('elegir-servicio', pick);
    return () => window.removeEventListener('elegir-servicio', pick);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const topic = service === unsure ? 'Aún no sé qué servicio necesito.' : `Me interesa: ${service}.`;
    const text = `Hola Ing. Robles, soy ${data.get('nombre').trim()}. ${topic}\n\n${data.get('mensaje').trim()}`;
    window.open(whatsappUrl(text), '_blank', 'noopener');
  };

  return (
    <section id="contacto" className="relative overflow-hidden border-t-2 border-traza py-16 sm:py-24">
      <div className="wrap relative grid lg:grid-cols-2 gap-12 lg:gap-20">
        <div>
          <h2 className="h-sec">¿Qué necesitas resolver?</h2>
          <p className="mt-5 text-lg text-plata max-w-[46ch]">
            Escríbeme con tus palabras, no hace falta que sea técnico.
          </p>
          <p className="mt-10">
            <a className="text-[clamp(1.8rem,4.6vw,3.25rem)] leading-none font-bold text-ambar hover:text-white whitespace-nowrap" href={`tel:${business.phone.replace(/[\s-]/g, '')}`}>
              {business.phone}
            </a>
          </p>
          <p className="mt-5 text-xl">
            <a className="hover:text-ambar break-words" href={`mailto:${business.email}`}>{business.email}</a>
          </p>
          <p className="mt-2 text-xl text-plata">{business.location}</p>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <label className="block">
            <span className="block mb-2 font-semibold">Tu nombre</span>
            <input className="field" name="nombre" autoComplete="name" required />
          </label>
          <label className="block">
            <span className="block mb-2 font-semibold">Servicio</span>
            <select className="field" value={service} onChange={(e) => setService(e.target.value)}>
              <option>{unsure}</option>
              {services.map((s) => <option key={s.id}>{s.name}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="block mb-2 font-semibold">Qué necesitas</span>
            <textarea className="field" name="mensaje" rows={4} required placeholder="Ejemplo: quiero cuatro cámaras para mi tienda." />
          </label>
          <button type="submit" className="btn corte w-full">Continuar en WhatsApp</button>
          <p className="text-plata">Se abre WhatsApp con tu mensaje listo para enviar.</p>
        </form>
      </div>
    </section>
  );
}

'use client';

import { services } from '@/lib/data';
import ServiceIcon from '@/components/ServiceIcon';

export default function Services() {
  const choose = (name) =>
    window.dispatchEvent(new CustomEvent('elegir-servicio', { detail: name }));

  return (
    <section id="servicios" aria-label="Servicios">
      <div className="wrap canal-wrap">
        <div className="lista">
          <div className="pata pata-a" />
          <div className="pata pata-r" />
          <ul>
            {services.map((s) => (
              <li key={s.id} className="servicio">
                <div className="nodo"><ServiceIcon name={s.icon} /></div>
                <div className="servicio-texto">
                  <h2 className="text-[1.75rem] sm:text-4xl">{s.name}</h2>
                  <p className="mt-3 text-plata text-lg max-w-[52ch]">{s.text}</p>
                </div>
                <div className="servicio-detalle mt-4 lg:mt-0">
                  <ul className="text-lg leading-relaxed">
                    {s.includes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a
                    href="#contacto"
                    onClick={() => choose(s.name)}
                    aria-label={`Cotizar ${s.name}`}
                    className="inline-block mt-2 py-2 font-bold text-ambar underline underline-offset-4 decoration-2 hover:text-white"
                  >
                    Cotizar
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

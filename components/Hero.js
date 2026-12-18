import { business } from '@/lib/data';
import { whatsappUrl } from '@/lib/whatsapp';
import { CircuitField } from '@/components/Circuit';

export default function Hero() {
  return (
    <section id="top" className="portada">
      <div className="wrap">
        <div className="portada-texto relative z-10 pt-12 pb-10 lg:py-0">
          <h1 className="text-[clamp(2.6rem,6vw,5rem)] !leading-[1.02]">
            Ing. Andreé <br />Robles Méndez
          </h1>
          <p className="mt-4 text-xl sm:text-2xl text-plata">{business.title}</p>
          <p className="mt-6 text-2xl sm:text-[1.75rem] leading-snug font-semibold max-w-[24ch]">{business.pitch}</p>
          <div className="mt-8">
            <a
              href={whatsappUrl('Hola Ing. Robles, quiero una cotización.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn corte"
            >
              Cotizar por WhatsApp
            </a>
          </div>
        </div>
        <div className="arte">
          <CircuitField id="pistas-portada" letters />
        </div>
      </div>
    </section>
  );
}

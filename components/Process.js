import { business, steps } from '@/lib/data';

export default function Process() {
  return (
    <section id="proceso" className="py-16 sm:py-24">
      <div className="wrap">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-5 lg:gap-16 lg:items-end">
          <h2 className="h-sec">De la llamada a la entrega</h2>
          <p className="text-lg text-plata">{business.about}</p>
        </div>
        <ol className="mt-12 grid lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.name} className="relative pl-12 pb-9 last:pb-0 lg:pl-0 lg:pb-0 lg:pt-14 lg:pr-8 group">
              <span aria-hidden="true" className="absolute bg-ambar left-[11px] top-3 bottom-[-12px] w-1.5 lg:left-3 lg:right-[-12px] lg:top-[11px] lg:bottom-auto lg:w-auto lg:h-1.5 group-last:hidden" />
              <span aria-hidden="true" className="absolute left-0 top-0 size-7 rounded-full border-[6px] border-ambar bg-grafito" />
              <h3 className="text-2xl">{step.name}</h3>
              <p className="mt-2 text-lg text-plata">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

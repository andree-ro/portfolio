import CompareDemo from '@/components/CompareDemo';

export default function BeforeAfter() {
  return (
    <section className="claro bg-ambar text-carbon py-16 sm:py-24">
      <div className="wrap">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-5 lg:gap-16 lg:items-end mb-10">
          <h2 className="h-sec">¿Todavía llevas tu negocio en Excel?</h2>
          <p className="text-lg">
            Es la misma caja del mismo día. De un lado, como se lleva a mano; del otro, en un sistema.
          </p>
        </div>
        <CompareDemo />
      </div>
    </section>
  );
}

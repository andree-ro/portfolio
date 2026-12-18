import { business } from '@/lib/data';
import { Monogram } from '@/components/Circuit';

export default function Footer() {
  return (
    <footer className="border-t-2 border-traza">
      <div className="wrap py-8 flex items-center gap-5">
        <Monogram className="h-12 w-auto shrink-0" />
        <p className="leading-snug">
          <span className="font-bold">{business.name}</span><br />
          <span className="text-plata">{business.title}</span>
        </p>
      </div>
    </footer>
  );
}

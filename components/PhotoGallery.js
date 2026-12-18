import { listPhotos } from '@/lib/media';

export default function PhotoGallery() {
  const photos = listPhotos();
  if (!photos.length) return null;

  return (
    <section aria-label="Fotos de instalaciones" className="claro bg-white text-carbon py-16 sm:py-24">
      <div className="wrap">
        <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {photos.map((p) => (
            <li key={p.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} loading="lazy" className="w-full aspect-[4/3] object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

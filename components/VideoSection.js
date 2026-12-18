import { introVideo } from '@/lib/data';
import { findVideo } from '@/lib/media';

export default function VideoSection() {
  const src = findVideo('presentacion');
  if (!src && !introVideo.youtubeId) return null;

  return (
    <section id="video" className="claro bg-white text-carbon py-16 sm:py-24">
      <div className="wrap">
      <h2 className="h-sec mb-8">{introVideo.title}</h2>
      <div className="aspect-video bg-grafito">
        {introVideo.youtubeId ? (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${introVideo.youtubeId}`}
            title={introVideo.title}
            loading="lazy"
            allow="fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video className="w-full h-full" src={`${src}#t=0.1`} controls playsInline preload="metadata" aria-label={introVideo.title} />
        )}
      </div>
      </div>
    </section>
  );
}

import fs from 'node:fs';
import path from 'node:path';

const dir = (name) => path.join(process.cwd(), 'public', name);

// Ruta pública del video si existe en public/video.
export function findVideo(name) {
  return fs.existsSync(path.join(dir('video'), `${name}.mp4`)) ? `/video/${name}.mp4` : null;
}

// Todas las fotos de public/fotos. El nombre del archivo se usa como descripción.
export function listPhotos() {
  if (!fs.existsSync(dir('fotos'))) return [];
  return fs
    .readdirSync(dir('fotos'))
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort()
    .map((f) => ({ src: `/fotos/${encodeURIComponent(f)}`, alt: f.replace(/\.\w+$/, '').replace(/[-_]+/g, ' ') }));
}

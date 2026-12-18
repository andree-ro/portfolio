# Sitio web de Ing. Andreé Robles

Hecho con Next.js y Tailwind CSS.

## Ver el sitio en tu computadora

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Cambiar textos, servicios y contacto

Todo el contenido está en `lib/data.js`. Los colores están al inicio de `app/globals.css`.

## Agregar videos

| Video | Dónde va |
| --- | --- |
| Presentación | `public/video/presentacion.mp4` |

Al guardar el archivo con ese nombre, el video aparece solo en la página.
Si la página ya está publicada, sube el cambio a GitHub para que se vuelva a generar.

Usa MP4 (H.264), idealmente de menos de 30 MB. GitHub no acepta archivos de más de 100 MB.
Para videos largos, súbelos a YouTube y pega el ID en `introVideo.youtubeId`, en `lib/data.js`.

## Agregar fotos de instalaciones

Guarda tus fotos (JPG, PNG o WebP) en `public/fotos`. Aparecen solas debajo del comparador de Excel.
Ponles nombres descriptivos, por ejemplo `camaras-tienda-zona-3.jpg`, porque el nombre se usa como descripción.

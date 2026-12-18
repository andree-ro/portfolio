import localFont from 'next/font/local';
import './globals.css';

const chakra = localFont({
  src: [
    { path: './fonts/chakra-petch-latin-500-normal.woff2', weight: '500' },
    { path: './fonts/chakra-petch-latin-600-normal.woff2', weight: '600' },
    { path: './fonts/chakra-petch-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-chakra',
  display: 'swap',
});

export const metadata = {
  title: 'Ing. Andreé Robles | Sistemas, redes y cámaras en Quetzaltenango',
  description:
    'Sistemas a medida, aplicaciones web, automatizaciones, redes, cámaras de seguridad y mantenimiento de equipos en Quetzaltenango, Guatemala.',
  openGraph: {
    title: 'Ing. Andreé Robles Méndez',
    description: 'Sistemas, redes y cámaras de seguridad para tu negocio.',
    locale: 'es_GT',
    type: 'website',
  },
};

export const viewport = { themeColor: '#3a3f47' };

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={chakra.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}

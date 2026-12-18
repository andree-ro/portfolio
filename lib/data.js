// Todo el contenido del sitio vive aquí. Para cambiar un texto, edita este archivo.

export const business = {
  name: 'Ing. Andreé Robles Méndez',
  shortName: 'Ing. Andreé Robles',
  title: 'Ingeniero en Informática y Sistemas',
  pitch: 'Sistemas, redes y cámaras de seguridad para tu negocio.',
  about:
    'Soy Andreé Robles. Estudié Ingeniería en Informática y Sistemas en la Universidad Rafael Landívar. Hablas directo conmigo desde la primera llamada hasta la entrega.',
  location: 'Quetzaltenango, Guatemala',
  email: 'ing.roblesandree@gmail.com',
  phone: '+502 4059-1984',
  whatsapp: '50240591984', // solo números, con código de país
};

// icon: sistemas | web | automatizacion | redes | camaras | equipos
export const services = [
  {
    id: 'sistemas',
    icon: 'sistemas',
    name: 'Sistemas a medida',
    text: 'Ventas, inventario, caja, pagos y reportes en un solo lugar. Listos para usar o hechos desde cero para tu negocio.',
    includes: ['Usuarios con permisos', 'Reportes automáticos', 'Traslado desde Excel'],
  },
  {
    id: 'web',
    icon: 'web',
    name: 'Aplicaciones web',
    text: 'Páginas para tu empresa y aplicaciones que tus clientes o tu equipo usan desde el navegador.',
    includes: ['Para celular y computadora', 'Contacto por WhatsApp', 'Publicación en internet'],
  },
  {
    id: 'automatizaciones',
    icon: 'automatizacion',
    name: 'Automatizaciones',
    text: 'Lo que hoy copias, calculas o envías a mano todos los días, resuelto por un proceso que corre solo.',
    includes: ['Reportes y cálculos', 'Avisos y recordatorios', 'Conexión entre sistemas'],
  },
  {
    id: 'redes',
    icon: 'redes',
    name: 'Redes',
    text: 'Instalación y configuración de internet cableado y WiFi para oficinas, locales y casas.',
    includes: ['Cableado', 'Routers y puntos de acceso', 'Revisión de fallas'],
  },
  {
    id: 'camaras',
    icon: 'camaras',
    name: 'Cámaras de seguridad',
    text: 'Venta e instalación. Te ayudo a elegir el equipo y a decidir dónde va cada cámara.',
    includes: ['Venta del equipo', 'Instalación', 'Configuración y uso'],
  },
  {
    id: 'equipos',
    icon: 'equipos',
    name: 'Equipos de cómputo',
    text: 'Mantenimiento preventivo para que no fallen, y correctivo para cuando ya fallaron.',
    includes: ['Limpieza y revisión', 'Diagnóstico', 'Reparación'],
  },
];

export const steps = [
  { name: 'Me cuentas', text: 'Por WhatsApp o llamada, con tus palabras.' },
  { name: 'Reviso', text: 'Veo el lugar, el equipo o la forma en que trabajas hoy.' },
  { name: 'Cotizo', text: 'Recibes por escrito qué incluye, cuánto cuesta y cuánto tarda.' },
  { name: 'Entrego', text: 'Lo dejo funcionando y te enseño a usarlo.' },
];

// VIDEO DE PRESENTACIÓN
// Opción 1: guarda tu video como public/video/presentacion.mp4 y aparece solo.
// Opción 2: súbelo a YouTube y pega aquí el ID (lo que va después de "v=").
export const introVideo = { title: 'Míralo en video', youtubeId: '' };

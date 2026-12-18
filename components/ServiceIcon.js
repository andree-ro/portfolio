// Los íconos de sistemas, redes, cámaras y equipos son los de la tarjeta.
const icons = {
  sistemas: <path d="M6 5 2.5 9 6 13M12 5l3.5 4-3.5 4M10.3 3.5 7.7 14.5" />,
  web: <path d="M2 3h14v12H2ZM2 6.5h14M4.2 4.8h.1M6.2 4.8h.1M5 9.5h4M5 12h2.5M11 9.5h2.5V12H11Z" />,
  automatizacion: <path d="M3 8V6l2.5-2.5H13M11 1.5l2 2-2 2M15 10v2l-2.5 2.5H5M7 16.5l-2-2 2-2M9.8 6.5 7.8 9.3h2.6L8.4 12" />,
  redes: <><circle cx="9" cy="3.8" r="2" /><circle cx="3.8" cy="14" r="2" /><circle cx="14.2" cy="14" r="2" /><path d="M9 5.8v3.7M3.8 12V9.5h10.4V12" /></>,
  camaras: <><path d="M2 4.5h10.5L16 7v3.5H2ZM5 10.5v4H1.5" /><circle cx="11.5" cy="7.5" r="1" /></>,
  equipos: <path d="M2 3h14v9H2ZM6 15.5h6M9 12v3.5M5 7.5h2.2l1.2-2L10 9.5l1-2h2" />,
};

export default function ServiceIcon({ name }) {
  return (
    <svg viewBox="0 0 18 18" className="w-[62%] h-auto" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

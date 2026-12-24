// Siluetas de los sitios que un turista sí reconoce. Dibujadas a mano
// (no son de ninguna librería) para que un alemán que no ha oído
// "Eixample" en su vida sepa de un vistazo cuál es su parking.
const DIBUJOS = {
  // Sagrada Família: las torres de distinta altura.
  sagrada: (
    <>
      <path d="M4 21 5.6 10 7.2 21" />
      <path d="M8.8 21 10.8 5 12.8 21" />
      <path d="M13.6 21 15.2 8 16.8 21" />
      <path d="M18 21 19.2 12 20.4 21" />
      <path d="M10.8 5V3M9.9 3.9h1.8" />
      <path d="M3 21h18" />
    </>
  ),
  // La Pedrera: la fachada ondulada y una chimenea en el terrado.
  pedrera: (
    <>
      <path d="M4 11q2-2 4 0t4 0t4 0t4 0" />
      <path d="M4 15q2-2 4 0t4 0t4 0t4 0" />
      <path d="M4 19q2-2 4 0t4 0t4 0t4 0" />
      <path d="M4 11v10M20 11v10" />
      <path d="M8 10.4V8a1.4 1.4 0 0 1 2.8 0v2.4" />
      <path d="M14 10.4V7.2a1.4 1.4 0 0 1 2.8 0v3.2" />
      <path d="M3 21h18" />
    </>
  ),
  // Casa Batlló: el tejado curvo de escamas y la torre con la cruz.
  batllo: (
    <>
      <path d="M5 13C5 7.5 8.4 5 12 5c3.6 0 6.6 2.6 7 8" />
      <path d="M7.4 7.6V4M6.2 5.1h2.4" />
      <path d="M5.4 12.6q1.65-1.5 3.3 0t3.3 0t3.3 0" />
      <path d="M5 13v8M19 13v8" />
      <path d="M8 16.2h2.6v2.6H8zM13.4 16.2H16v2.6h-2.6z" />
      <path d="M3 21h18" />
    </>
  ),
  // Plaça d'Espanya: las dos torres de ladrillo y la fuente en medio.
  espanya: (
    <>
      <path d="M4 21V9l2-3 2 3v12" />
      <path d="M16 21V9l2-3 2 3v12" />
      <path d="M10 21v-3.5a2 2 0 0 1 4 0V21" />
      <path d="M12 14v-2" />
      <path d="M3 21h18" />
    </>
  ),
  // Montjuïc: la montaña con el castillo arriba.
  montjuic: (
    <>
      <path d="M8 13.2V9.6h8v3.6" />
      <path d="M8 9.6V7.8h1.6v1.2h1.6V7.8h1.6v1.2h1.6V7.8H16v1.8" />
      <path d="M2 21c2.6-5.2 5.4-7.8 10-7.8s7.4 2.6 10 7.8" />
    </>
  ),
  // Las Arenas: la plaza de toros redonda con sus arcos.
  arenas: (
    <>
      <path d="M3.5 12.5a8.5 6 0 0 1 17 0" />
      <path d="M3.5 12.5h17" />
      <path d="M3.5 12.5V21M20.5 12.5V21" />
      <path d="M6.4 21v-3a1.6 1.6 0 0 1 3.2 0v3M14.4 21v-3a1.6 1.6 0 0 1 3.2 0v3" />
      <path d="M3 21h18" />
    </>
  ),
};

export default function Monumento({ nombre, className = "h-7 w-7" }) {
  const dibujo = DIBUJOS[nombre];
  if (!dibujo) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dibujo}
    </svg>
  );
}

// =========================================================================
// Todos los datos del negocio en un solo sitio.
// Para cambiar un precio, un horario o un teléfono se toca AQUÍ y cambia
// en toda la web. No hay que buscarlo por los componentes.
// =========================================================================

// ─── TARIFAS ─────────────────────────────────────────────────────────────
// Estos son los números del cartel oficial colgado en el parking
// ("TARIFES D'APARCAMENT 2026", Gremi de Garatges de Barcelona i Província),
// fotografiado en /public/fotos/img_6706.jpg.
//
// Confirmado: valen los del cartel. Los de "web Plafer.docx" son viejos.
export const TARIFAS = {
  primerTramo: { texto: "Primeros 10 minutos", precio: "0,10 €/min" },
  restoTiempo: { texto: "Del minuto 11 en adelante", precio: "0,06 €/min" },
  maximoDia:   { texto: "Máximo por 24 horas", precio: "27,40 €" },
  nota: "Para unas horas o un día suelto no reserves: ven cuando quieras y paga al salir.",
};

// ─── APARCAMIENTOS ───────────────────────────────────────────────────────
export const PARKINGS = [
  {
    id: "mallorca",
    nombre: "Plafer Mallorca",
    barrio: "Eixample",
    descripcion:
      "En pleno Eixample, a un paseo de la Pedrera, Casa Batlló y el centro. Renovado hace poco.",
    direccion: "C. de Mallorca, 219–221",
    cp: "08008 Barcelona",
    // Para el botón "cuál me pilla más cerca". Sacadas del mapa, con la
    // precisión de un portal: de sobra para saber cuál de los dos está cerca.
    coords: { lat: 41.3908, lon: 2.1574 },
    // Lo que un turista sí reconoce. El barrio no le dice nada.
    cerca: [
      { icono: "sagrada", texto: "Sagrada Família" },
      { icono: "pedrera", texto: "La Pedrera" },
      { icono: "batllo",  texto: "Casa Batlló" },
    ],
    telefono: "934 53 53 84",
    telefonoLink: "+34934535384",
    mapa: "https://www.google.com/maps/search/?api=1&query=Carrer+de+Mallorca+219+Barcelona",
    servicios: [
      { icono: "techo",    texto: "Cubierto" },
      { icono: "camara",   texto: "Vigilado, con cámaras 24 h" },
      { icono: "reloj",    texto: "Abierto 24 h, todos los días" },
      // El cartel de la entrada dice ALÇADA MAX 1'85.
      { icono: "medidas",  texto: "Altura máxima 1,85 m" },
    ],
    fotoPrincipal: {
      src: "/fotos/img_6707.webp",
      alt: "Entrada del parking desde la calle Mallorca, con el cartel azul ENTRADA PARKING y una flecha hacia abajo.",
    },
    fotos: [
      {
        src: "/fotos/img_6705.webp",
        alt: "Interior del garaje: paso de peatones pintado en azul que separa a la gente de los coches.",
      },
    ],
  },
  {
    id: "abanto",
    nombre: "Plafer Abanto",
    barrio: "Plaça d'Espanya",
    descripcion:
      "Junto a la Gran Via y Plaça d'Espanya, cerca de Montjuïc, la Fira y Las Arenas. De obra nueva, con plazas amplias y maniobras fáciles.",
    direccion: "C. de Sant Pere d'Abanto, 14",
    cp: "08014 Barcelona",
    coords: { lat: 41.3737, lon: 2.1429 },
    cerca: [
      { icono: "espanya",  texto: "Plaça d'Espanya" },
      { icono: "montjuic", texto: "Montjuïc" },
      { icono: "arenas",   texto: "Las Arenas" },
    ],
    telefono: "933 32 28 51",
    telefonoLink: "+34933322851",
    mapa: "https://www.google.com/maps/search/?api=1&query=Carrer+de+Sant+Pere+d'Abanto+14+Barcelona",
    servicios: [
      { icono: "techo",   texto: "Cubierto" },
      { icono: "camara",  texto: "Vigilancia de día" },
      { icono: "reloj",   texto: "Entras de lunes a sábado, 7:00–22:00 · sales a cualquier hora" },
      { icono: "medidas", texto: "Hasta 2,20 alto · 3,00 ancho · 6,00 largo" },
    ],
    avisoEntrada: "Los domingos no se puede entrar.",
    // Todavía no hay fotos de Abanto: mientras, su ficha sale sin fotos.
    fotoPrincipal: null,
    fotos: [],
  },
];

// ─── EMPRESA ─────────────────────────────────────────────────────────────
export const EMPRESA = {
  nombre: "Plafer Parking",
  razonSocial: "Garatges Plafer S.L.U.",
  gremio: "Afiliados al Gremi de Garatges de Barcelona i Província",
  // Provisional. Cuando haya dominio propio, aquí va el correo bueno.
  correo: "garatgesplafes@hotmail.com",
};

// Foto ancha de la portada.
export const FOTO_PORTADA = {
  src: "/fotos/img_6710.webp",
  alt: "Cartel luminoso azul con la palabra PARKING y dos flechas hacia abajo, dentro del garaje.",
};

// Foto del cartel de tarifas, que se enseña junto a la tabla de precios.
export const FOTO_CARTEL = {
  src: "/fotos/img_6706.webp",
  alt: "Cartel oficial de tarifas del Gremi de Garatges de Barcelona colgado en la pared del parking.",
};

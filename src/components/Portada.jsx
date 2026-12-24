import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Icono from "./Icono";
import Monumento from "./Monumento";
import { PARKINGS, EMPRESA, FOTO_PORTADA } from "../datos";
import { distanciaKm } from "../lib/distancia";

// Primera pantalla de la web: antes de nada hay que elegir parking.
// Cada mitad es un enlace de verdad (?p=id), así que funciona con el
// botón de atrás y sin JavaScript.

const TITULO = ["Primero", "elige", "tu", "parking"];

// Más lejos de esto, decir "el más cercano" no ayuda: quien mira la web
// desde su casa en Berlín no viene andando.
const LEJOS_KM = 30;

function Mitad({ p, i, quieto, cercano }) {
  const foto = p.fotoPrincipal ?? FOTO_PORTADA;
  const esElCercano = cercano?.id === p.id;

  return (
    <motion.a
      href={`?p=${p.id}`}
      data-uso={`portada-${p.id}`}
      aria-label={`Entrar en ${p.nombre}. Para situarte: ${p.cerca.map((c) => c.texto).join(", ")}`}
      className={`group focus-ring relative flex flex-1 flex-col justify-end overflow-hidden
                 border-plafer-papel/15 p-7 text-plafer-nieve
                 transition-[flex-grow] duration-500 ease-out
                 max-md:border-b md:border-r md:p-12 md:last:border-r-0 md:hover:flex-[1.35]
                 ${esElCercano ? "md:flex-[1.35]" : ""}`}
      initial={{ opacity: 0, y: quieto ? 0 : i === 0 ? -40 : 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={quieto ? { duration: 0 } : { duration: 0.9, delay: 0.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <img
        src={foto.src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-45 transition-[transform,opacity]
                   duration-700 ease-out group-hover:scale-105 group-hover:opacity-60"
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t from-plafer-tinta via-plafer-tinta/70 to-plafer-tinta/35
                   transition-colors duration-500 group-hover:from-plafer-marca/80
                   ${esElCercano ? "from-plafer-marca/80" : ""}`}
        aria-hidden="true"
      />

      <div className="relative">
        {esElCercano && (
          <p className="mb-4 inline-block bg-plafer-nieve px-3 py-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-plafer-tinta">
            El más cercano · a {cercano.texto}
          </p>
        )}

        <h2 className="text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[0.95] tracking-tightest">
          {p.nombre}
        </h2>

        {/* Lo que de verdad orienta a quien no es de aquí: no el barrio,
            sino el dibujo de lo que ha venido a ver. */}
        <p className="mt-5 text-[14px] font-semibold uppercase tracking-[0.16em] text-white/60">
          Para situarte
        </p>
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {p.cerca.map((c) => (
            <li
              key={c.texto}
              className="flex items-center gap-3 border border-plafer-nieve/25 bg-plafer-tinta/35 px-3.5 py-2.5
                         text-[15px] font-medium backdrop-blur-sm"
            >
              <Monumento nombre={c.icono} className="h-9 w-9 shrink-0" />
              {c.texto}
            </li>
          ))}
        </ul>

        <p className="mt-4 flex items-center gap-1.5 text-[15px] text-white/55">
          <Icono nombre="mapa" className="h-4 w-4 shrink-0" />
          {p.direccion} · {p.barrio}
        </p>

        <p className="mt-6 inline-flex items-center gap-2 border-b-2 border-plafer-nieve/40 pb-1 text-[15px] font-semibold
                      transition-colors group-hover:border-plafer-nieve">
          Entrar
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
        </p>
      </div>
    </motion.a>
  );
}

export default function Portada() {
  const quieto = useReducedMotion();
  const [estado, setEstado] = useState("");      // "" | buscando | lejos | fallo
  const [cercano, setCercano] = useState(null);  // { id, texto }

  function buscarCercano() {
    if (!navigator.geolocation) return setEstado("fallo");
    setEstado("buscando");

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const yo = { lat: coords.latitude, lon: coords.longitude };
        const [mejor] = PARKINGS
          .map((p) => ({ id: p.id, km: distanciaKm(yo, p.coords) }))
          .sort((a, b) => a.km - b.km);

        if (mejor.km > LEJOS_KM) {
          setCercano(null);
          setEstado("lejos");
          return;
        }

        setCercano({
          id: mejor.id,
          texto: mejor.km < 1 ? `${Math.round(mejor.km * 1000)} m` : `${mejor.km.toFixed(1)} km`,
        });
        setEstado("");
        // Solo se guarda cuál salió, nunca dónde está la persona.
        window.usage?.anotar("portada-cercano", mejor.id);
      },
      () => setEstado("fallo"),
      { timeout: 8000, maximumAge: 300000 },
    );
  }

  return (
    <main className="flex min-h-[100svh] flex-col bg-plafer-tinta">
      <div className="mx-auto w-full max-w-[1180px] px-5 pb-8 pt-10 md:px-8 md:pb-12 md:pt-14">
        <p className="flex items-center gap-2.5 text-plafer-nieve">
          <span
            className="grid h-8 w-8 place-items-center bg-plafer-marca text-[17px] font-extrabold leading-none text-white"
            aria-hidden="true"
          >
            P
          </span>
          <span className="text-[19px] font-bold tracking-tightest">{EMPRESA.nombre}</span>
        </p>

        <h1 aria-label={TITULO.join(" ")} className="mt-8 flex flex-wrap gap-x-[0.28em] text-[clamp(2.2rem,6.5vw,4.6rem)] font-extrabold leading-[0.95] tracking-tightest text-plafer-nieve md:mt-12">
          {TITULO.map((palabra, i) => (
            <motion.span
              key={palabra}
              initial={{ opacity: 0, y: quieto ? 0 : "0.5em" }}
              animate={{ opacity: 1, y: 0 }}
              transition={quieto ? { duration: 0 } : { duration: 0.6, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              {palabra}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={quieto ? { duration: 0 } : { duration: 0.6, delay: 0.5 }}
        >
          <p className="mt-5 max-w-lectura text-[1.05rem] leading-relaxed text-white/60">
            Dos aparcamientos en el centro de Barcelona, mismas tarifas.
            Elige el tuyo y verás solo lo suyo: horarios, medidas y prereserva.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={buscarCercano}
              disabled={estado === "buscando"}
              data-uso="portada-ubicacion"
              className="focus-ring inline-flex items-center gap-2 border border-plafer-nieve/35 px-4 py-2.5 text-[15px]
                         font-semibold text-plafer-nieve transition-colors hover:bg-plafer-nieve hover:text-plafer-tinta
                         disabled:opacity-50"
            >
              <Icono nombre="mapa" className="h-4 w-4" />
              {estado === "buscando" ? "Mirando dónde estás…" : "¿Cuál me pilla más cerca?"}
            </button>

            <p className="max-w-[40ch] text-[14px] text-white/55" role="status">
              {estado === "lejos" &&
                "Ahora mismo estás lejos de Barcelona, así que la distancia no te sirve de nada. Elige por lo que vayas a visitar."}
              {estado === "fallo" &&
                "No hemos podido saber dónde estás. Elige por lo que vayas a visitar."}
              {!estado && cercano && "Marcado abajo. La distancia es en línea recta."}
            </p>
          </div>
        </motion.div>
      </div>

      <div className="flex flex-1 flex-col border-t border-plafer-papel/15 md:flex-row">
        {PARKINGS.map((p, i) => (
          <Mitad key={p.id} p={p} i={i} quieto={quieto} cercano={cercano} />
        ))}
      </div>
    </main>
  );
}

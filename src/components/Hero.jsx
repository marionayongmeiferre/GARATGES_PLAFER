import Icono from "./Icono";
import Monumento from "./Monumento";
import { TARIFAS, FOTO_PORTADA } from "../datos";

export default function Hero({ p }) {
  const foto = p.fotoPrincipal ?? FOTO_PORTADA;

  return (
    <section id="inicio" className="border-b border-plafer-linea bg-plafer-papel">

      {/* Lo primero de cada parking: su foto y su nombre. Quien viene de la
          portada tiene que ver enseguida que ha entrado donde quería. */}
      <div className="relative isolate flex min-h-[46svh] items-end overflow-hidden bg-plafer-tinta md:min-h-[58svh]">
        <img
          src={foto.src}
          alt={foto.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-plafer-tinta via-plafer-tinta/60 to-plafer-tinta/20"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-[1180px] px-5 pb-10 pt-20 md:px-8 md:pb-14 md:pt-28">
          <p className="text-[14px] font-semibold uppercase tracking-[0.18em] text-white/65">
            Por minutos o por días
          </p>

          <h1 className="mt-3 text-balance text-[clamp(2.4rem,6.5vw,4.6rem)] font-extrabold leading-[0.95] tracking-tightest text-plafer-nieve">
            {p.nombre}
          </h1>

          <p className="mt-4 flex items-center gap-1.5 text-[1.05rem] text-white/75">
            <Icono nombre="mapa" className="h-4 w-4 shrink-0" />
            {p.direccion} · {p.barrio}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2.5 text-plafer-nieve">
            {p.cerca.map((c) => (
              <li
                key={c.texto}
                className="flex items-center gap-3 border border-plafer-nieve/25 bg-plafer-tinta/35 px-3.5 py-2.5
                           text-[15px] font-medium backdrop-blur-sm"
              >
                <Monumento nombre={c.icono} className="h-8 w-8 shrink-0" />
                {c.texto}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1180px] px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">

        <p className="max-w-lectura text-pretty text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed text-plafer-humo">
          Garaje cubierto y vigilado en el centro de Barcelona. Para un rato, entra
          directamente y paga por minutos: no hace falta reservar nada. Si vas a dejar
          el coche varios días, pídenos precio antes.
        </p>

        {/* Las dos maneras de aparcar. Lo primero que tiene que entender
            quien llega: cuál de las dos es la suya. */}
        <div className="mt-12 grid gap-px overflow-hidden border border-plafer-linea bg-plafer-linea sm:grid-cols-2">

          <div className="bg-plafer-papel p-7">
            <Icono nombre="coche" className="h-7 w-7 text-plafer-marca" />
            <h2 className="mt-5 text-[1.3rem] font-bold tracking-tightest">Vengo un rato</h2>
            <p className="mt-2.5 max-w-[34ch] text-[15px] leading-relaxed text-plafer-humo">
              Entra sin avisar. Pagas por minutos al salir, con un máximo
              de {TARIFAS.maximoDia.precio} al día.{p.avisoEntrada && ` ${p.avisoEntrada}`}
            </p>
            <a href="#tarifas" className="focus-ring mt-5 inline-block text-[15px] font-semibold text-plafer-marca underline underline-offset-4">
              Ver tarifas
            </a>
          </div>

          <div className="bg-plafer-nieve p-7">
            <Icono nombre="fecha" className="h-7 w-7 text-plafer-marca" />
            <h2 className="mt-5 text-[1.3rem] font-bold tracking-tightest">Dejo el coche días</h2>
            <p className="mt-2.5 max-w-[34ch] text-[15px] leading-relaxed text-plafer-humo">
              Pídenos precio antes de venir. Te damos uno cerrado para
              toda la estancia.
            </p>
            <a
              href="#prereserva"
              data-uso="hero-prereserva"
              className="focus-ring mt-5 inline-block bg-plafer-marca px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-plafer-tinta"
            >
              Pedir prereserva
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

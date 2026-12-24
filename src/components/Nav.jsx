import Icono from "./Icono";

export default function Nav({ p }) {
  return (
    <>
    <header className="sticky top-0 z-50 border-b border-plafer-linea bg-plafer-papel/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1180px] items-center gap-4 px-5 py-3 md:gap-10 md:px-8">

        <a href="#inicio" className="focus-ring flex items-center gap-2.5">
          <span
            className="grid h-8 w-8 place-items-center bg-plafer-marca text-[17px] font-extrabold leading-none text-white"
            aria-hidden="true"
          >
            P
          </span>
          <span className="text-[19px] font-bold tracking-tightest">{p.nombre}</span>
        </a>

        <nav className="ml-auto hidden gap-7 text-[15px] font-medium md:flex" aria-label="Principal">
          <a className="focus-ring hover:text-plafer-marca" href="#aparcamientos">El aparcamiento</a>
          <a className="focus-ring hover:text-plafer-marca" href="#tarifas">Tarifas</a>
          <a className="focus-ring hover:text-plafer-marca" href="#prereserva">Prereserva</a>
          <a className="focus-ring text-plafer-humo hover:text-plafer-marca" href="/">Cambiar de parking</a>
        </nav>

        <a
          href={`tel:${p.telefonoLink}`}
          className="focus-ring ml-auto inline-flex items-center gap-2 text-[15px] font-semibold text-plafer-marca md:ml-0"
        >
          <Icono nombre="telefono" className="h-4 w-4" />
          {p.telefono}
        </a>
      </div>
    </header>

    {/* En el móvil no cabe en la barra. Va fuera para que no se quede fija. */}
    <a
      href="/"
      className="focus-ring block border-b border-plafer-linea bg-plafer-papel px-5 py-3 text-[15px] font-medium text-plafer-humo md:hidden"
    >
      <span aria-hidden="true">← </span>Cambiar de parking
    </a>
    </>
  );
}

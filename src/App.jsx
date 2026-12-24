import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Parkings from "./components/Parkings";
import Tarifas from "./components/Tarifas";
import ComoVa from "./components/ComoVa";
import Prereserva from "./components/Prereserva";
import Footer from "./components/Footer";
import Portada from "./components/Portada";
import { PARKINGS } from "./datos";

// La web son dos: una por parking. Se eligen con ?p=mallorca o ?p=abanto.
// Sin ese parámetro sale la portada, que es la pantalla de elegir.
export default function App() {
  const id = new URLSearchParams(window.location.search).get("p");
  const p = PARKINGS.find((x) => x.id === id);

  if (!p) return <Portada />;

  const otro = PARKINGS.find((x) => x.id !== p.id);

  return (
    <>
      <a
        href="#contenido"
        className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-0 focus:top-0 focus:z-[60] focus:bg-plafer-marca focus:px-5 focus:py-3 focus:text-white"
      >
        Saltar al contenido
      </a>

      <Nav p={p} />

      <main id="contenido">
        <Hero p={p} />
        <Parkings p={p} />
        <Tarifas />
        <ComoVa />
        <Prereserva p={p} />
      </main>

      <Footer p={p} otro={otro} />
    </>
  );
}

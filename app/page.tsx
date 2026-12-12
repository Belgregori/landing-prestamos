import Encabezado from "@/components/Encabezado";
import Hero from "@/components/Hero";
import Simulador from "@/components/Simulador";
import CambioUSD from "@/components/CambioUSD";
import Legales from "@/components/Legales";
import Pie from "@/components/Pie";
import ScrollAtmosphere from "@/components/ScrollAtmosphere";
import WhatsAppFlotante from "@/components/WhatsAppFlotante";
import { SERVICIOS } from "@/lib/marca";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[var(--navy)] text-slate-200">
      <ScrollAtmosphere />
      <Encabezado />
      <Hero />

      <section className="relative z-10 mx-auto flex w-full max-w-lg flex-col gap-16 px-6 py-24">
        <header className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-[var(--gold)]/80">
            Servicios
          </p>
          <h2 className="font-display mt-3 text-4xl font-medium tracking-tight text-white">
            Tres servicios, un mismo criterio.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-400">
            Préstamos, cotización y asesoramiento, con las condiciones a la vista.
          </p>
          <nav className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 border-b border-white/10 pb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-500">
            {SERVICIOS.map((servicio) => (
              <a key={servicio.id} href={servicio.href} className="hover:text-white">
                {servicio.etiqueta}
              </a>
            ))}
          </nav>
        </header>

        <div id="prestamos">
          <Simulador />
        </div>
        <div id="cotizacion">
          <CambioUSD />
        </div>
        <div id="asesoramiento">
          <Legales />
        </div>
      </section>

      <Pie />
      <WhatsAppFlotante />
    </main>
  );
}

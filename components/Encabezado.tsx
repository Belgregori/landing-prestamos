import Marca from "@/components/Marca";
import { MARCA, SERVICIOS } from "@/lib/marca";

export default function Encabezado() {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6 sm:px-8">
      <a href="#inicio" className="flex items-center gap-3">
        <Marca className="h-8 w-8" />
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--ink)]">
            {MARCA.nombre}
          </p>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
            {MARCA.subtitulo}
          </p>
        </div>
      </a>
      <nav className="hidden items-center gap-7 text-[11px] uppercase tracking-[0.2em] text-slate-400 sm:flex">
        {SERVICIOS.map((servicio) => (
          <a key={servicio.id} href={servicio.href} className="transition hover:text-white">
            {servicio.etiqueta}
          </a>
        ))}
        <a href="#contacto" className="transition hover:text-white">
          Contacto
        </a>
      </nav>
    </header>
  );
}

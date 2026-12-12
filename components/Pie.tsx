import { MARCA, MENSAJES_WHATSAPP, urlWhatsApp } from "@/lib/marca";

export default function Pie() {
  return (
    <footer id="contacto" className="relative z-10 border-t border-white/10 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--gold)]/80">
          Contacto
        </p>
        <a
          href={urlWhatsApp(MENSAJES_WHATSAPP.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display mt-2 inline-block text-3xl font-medium text-white transition hover:text-[var(--gold)]"
        >
          {MARCA.whatsappVisible}
        </a>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
          Consultas por préstamos, cotización y asesoramiento. Atención privada,
          sujeta a evaluación. {MARCA.ciudad}.
        </p>
        <p className="mt-12 text-[10px] uppercase tracking-[0.2em] text-slate-600">
          {MARCA.nombre} · {MARCA.ciudad}
        </p>
      </div>
    </footer>
  );
}

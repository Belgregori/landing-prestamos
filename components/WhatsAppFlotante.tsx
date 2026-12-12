import IconoWhatsApp from "@/components/IconoWhatsApp";
import { MARCA, MENSAJES_WHATSAPP, urlWhatsApp } from "@/lib/marca";

export default function WhatsAppFlotante() {
  return (
    <a
      href={urlWhatsApp(MENSAJES_WHATSAPP.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escribir por WhatsApp al ${MARCA.whatsappVisible}`}
      className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#0b1220]/90 text-[#d7deea] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md transition hover:border-[var(--gold)]/40 hover:text-white"
    >
      <IconoWhatsApp className="h-5 w-5" />
    </a>
  );
}

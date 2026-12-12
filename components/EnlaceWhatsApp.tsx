import IconoWhatsApp from "@/components/IconoWhatsApp";
import { urlWhatsApp } from "@/lib/marca";

type Props = {
  mensaje: string;
  children: React.ReactNode;
  className?: string;
  variante?: "principal" | "texto";
};

export default function EnlaceWhatsApp({
  mensaje,
  children,
  className = "",
  variante = "principal",
}: Props) {
  const estilos =
    variante === "texto"
      ? "inline-flex items-center justify-center gap-2 text-[12px] font-medium tracking-wide text-[var(--gold)] transition hover:text-[#d4b36d]"
      : "inline-flex items-center justify-center gap-2.5 bg-[var(--gold)] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#0b0f18] transition hover:bg-[#d4b36d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]/60";

  return (
    <a
      href={urlWhatsApp(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${estilos} ${className}`}
    >
      <IconoWhatsApp className="h-4 w-4 opacity-80" />
      {children}
    </a>
  );
}

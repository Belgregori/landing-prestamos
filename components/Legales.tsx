import PanelServicio from "@/components/PanelServicio";

const puntos = [
  "Los préstamos personales se evalúan caso por caso. No hay aprobación automática.",
  "La simulación y la cotización son de referencia: tasa, plazo y monto se confirman después.",
  "No somos un banco. La operatoria es privada y las condiciones finales se acuerdan por escrito o por WhatsApp antes de avanzar.",
];

export default function Legales() {
  return (
    <PanelServicio
      etiqueta="Asesoramiento"
      titulo="Condiciones a la vista"
      descripcion="Lo esencial antes de pedir un préstamo o una cotización."
    >
      <ol className="space-y-px bg-white/10">
        {puntos.map((punto, index) => (
          <li key={punto} className="flex gap-4 bg-[#080c16] px-4 py-4">
            <span className="mt-0.5 w-6 shrink-0 text-[11px] tabular-nums text-[var(--gold)]/80">
              0{index + 1}
            </span>
            <p className="text-sm leading-relaxed text-slate-300">{punto}</p>
          </li>
        ))}
      </ol>
    </PanelServicio>
  );
}

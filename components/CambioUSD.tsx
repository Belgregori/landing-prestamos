"use client";

import { useEffect, useState } from "react";
import EnlaceWhatsApp from "@/components/EnlaceWhatsApp";
import PanelServicio from "@/components/PanelServicio";
import { formatARS } from "@/lib/formato";
import { MENSAJES_WHATSAPP } from "@/lib/marca";

type DolarBlue = {
  venta: number;
  compra: number;
  fechaActualizacion?: string;
};

function horaReferencia(iso?: string) {
  if (!iso) return null;
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return null;
  const dd = String(fecha.getDate()).padStart(2, "0");
  const mm = String(fecha.getMonth() + 1).padStart(2, "0");
  const hh = String(fecha.getHours()).padStart(2, "0");
  const min = String(fecha.getMinutes()).padStart(2, "0");
  return `${dd}/${mm} ${hh}:${min}`;
}

export default function CambioUSD() {
  const [dolar, setDolar] = useState<DolarBlue | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://dolarapi.com/v1/dolares/blue", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("No se pudo obtener la cotización");
        return res.json();
      })
      .then(setDolar)
      .catch(() =>
        setError("No pudimos cargar la cotización. Probá de nuevo en unos minutos."),
      );
  }, []);

  const spread = dolar ? dolar.venta - dolar.compra : 0;
  const actualizado = horaReferencia(dolar?.fechaActualizacion);

  return (
    <PanelServicio
      etiqueta="Cotización"
      titulo="Dólar blue"
      descripcion="Referencia para consultar. El valor se cierra al momento de la operación."
    >
      {error && (
        <p className="border border-white/10 bg-black/25 px-4 py-4 text-center text-sm text-slate-300">
          {error}
        </p>
      )}

      {!error && !dolar && (
        <div className="space-y-3" aria-busy="true" aria-label="Cargando cotización">
          <div className="h-24 animate-pulse bg-white/5" />
          <div className="h-24 animate-pulse bg-white/5" />
        </div>
      )}

      {dolar && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-px bg-white/10">
            <div className="bg-[#080c16] px-4 py-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">Venta</p>
              <p className="font-display mt-2 text-[1.85rem] font-medium tracking-tight text-white">
                {formatARS(dolar.venta)}
              </p>
            </div>
            <div className="bg-[#080c16] px-4 py-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">Compra</p>
              <p className="font-display mt-2 text-[1.85rem] font-medium tracking-tight text-white">
                {formatARS(dolar.compra)}
              </p>
            </div>
          </div>
          <p className="text-center text-xs text-slate-500">
            Diferencia {formatARS(spread)}
            {actualizado ? ` · actualizado ${actualizado}` : ""} · no es una cotización cerrada
          </p>
          <EnlaceWhatsApp
            variante="texto"
            className="w-full"
            mensaje={MENSAJES_WHATSAPP.cambio(
              `Referencia venta ${formatARS(dolar.venta)} y compra ${formatARS(dolar.compra)}.`,
            )}
          >
            Consultar esta referencia
          </EnlaceWhatsApp>
        </div>
      )}
    </PanelServicio>
  );
}

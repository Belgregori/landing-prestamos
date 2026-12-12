"use client";

import { motion } from "framer-motion";
import EnlaceWhatsApp from "@/components/EnlaceWhatsApp";
import TarjetaPresentacion from "@/components/TarjetaPresentacion";
import { MENSAJES_WHATSAPP } from "@/lib/marca";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative z-10 flex min-h-[calc(100vh-5.5rem)] flex-col items-center justify-center px-6 pb-20 pt-6"
    >
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-14 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <motion.div
          className="order-2 max-w-lg text-center lg:order-1 lg:text-left"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-[var(--gold)]/85">
            Atención personalizada
          </p>
          <h1 className="font-display mt-4 text-4xl font-medium leading-[1.12] tracking-tight text-white sm:text-5xl">
            Claridad en cada operación.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-slate-400 lg:mx-0">
            Préstamos, cotización y asesoramiento. Te decimos las condiciones
            antes de avanzar: no hay oferta agresiva ni promesa que no se pueda
            sostener.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <EnlaceWhatsApp mensaje={MENSAJES_WHATSAPP.general}>
              Solicitar consulta
            </EnlaceWhatsApp>
            <a
              href="#prestamos"
              className="inline-flex items-center justify-center px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400 transition hover:text-white"
            >
              Ver servicios
            </a>
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <TarjetaPresentacion />
        </div>
      </div>
    </section>
  );
}

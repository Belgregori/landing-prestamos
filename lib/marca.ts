export const MARCA = {
  nombre: "Premium Finance",
  subtitulo: "Soluciones financieras",
  lema: "Confianza · Claridad · Resultados",
  ciudad: "Córdoba",
  whatsappNumero: "5493515906607",
  whatsappVisible: "351 590-6607",
  tasaMensual: 0.2,
  cuotasMax: 10,
} as const;

export const SERVICIOS = [
  { id: "prestamos", etiqueta: "Préstamos", href: "#prestamos" },
  { id: "cotizacion", etiqueta: "Cotización", href: "#cotizacion" },
  { id: "asesoramiento", etiqueta: "Asesoramiento", href: "#asesoramiento" },
] as const;

export const MENSAJES_WHATSAPP = {
  general: "Hola, quiero consultar por préstamos, cotización o asesoramiento.",
  prestamo: (detalle: string) => `Hola, quiero evaluar este préstamo.\n\n${detalle}`,
  cambio: (detalle: string) => `Hola, quiero consultar una operación de cambio.\n${detalle}`,
};

export function urlWhatsApp(mensaje: string) {
  return `https://wa.me/${MARCA.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
}

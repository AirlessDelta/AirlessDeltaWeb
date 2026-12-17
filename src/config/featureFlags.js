/**
 * Control centralizado de activación de módulos.
 * Cambia cualquier bandera a `true` o limpia `modulosEnDesarrollo` cuando se habilite la entrega final.
 */
export const featureFlags = {
  carritoCotizacion: true,
  calculadoraBoquillas: false,
  vistaTablaMaquinaria: false,

  // Módulos del menú marcados temporalmente en desarrollo
  modulosEnDesarrollo: {
    mantenimiento: {
      titulo: 'TALLER & MANTENIMIENTO PREVENTIVO',
      resumen:
        'El portal de soporte técnico, calendario de mantenimiento preventivo del primer mes y gestión de citas en taller se habilitará en la siguiente etapa de desarrollo.',
      entregables: [
        'Agenda de citas de taller en Lourdes Colón',
        'Seguimiento de garantía y mantenimiento de 30 días',
        'Guía técnica de cuidado de bombas Brushless',
      ],
    },
  },
};

export function esModuloEnDesarrollo(id) {
  return Boolean(featureFlags.modulosEnDesarrollo[id]);
}

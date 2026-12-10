/**
 * Control centralizado de activación de módulos.
 * Cambia cualquier bandera a `true` o limpia `modulosEnDesarrollo` cuando se habilite la entrega final.
 */
export const featureFlags = {
  carritoCotizacion: false,
  calculadoraBoquillas: false,
  vistaTablaMaquinaria: false,

  // Módulos del menú marcados temporalmente en desarrollo
  modulosEnDesarrollo: {
    accesorios: {
      titulo: 'ACCESORIOS ORIGINALES AIRLESS',
      resumen:
        'Estamos integrando el catálogo detallado de pistolas de alta presión, boquillas reversibles RAC X / FFLP y mangueras blindadas BlueShield con especificaciones y compatibilidad por equipo.',
      entregables: [
        'Catálogo completo de pistolas 3600 y 5000 PSI',
        'Guía de compatibilidad de boquillas de carburo',
        'Extensiones aeronáuticas y mangueras BlueShield',
      ],
    },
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

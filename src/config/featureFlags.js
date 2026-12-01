/**
 * Control centralizado de avance de módulos (Método Ponytail — YAGNI / Rollout por Fases).
 * Cambia cualquier bandera a `true` o limpia `modulosEnDesarrollo` cuando se habilite la entrega final.
 */
export const featureFlags = {
  // Desactivado para presentación de avance Fase 1 (Entrega programada: Semana 3-4)
  carritoCotizacion: false,
  calculadoraBoquillas: false,
  vistaTablaMaquinaria: false,

  // Módulos del menú marcados temporalmente en desarrollo para la presentación de avance
  modulosEnDesarrollo: {
    accesorios: {
      titulo: 'ACCESORIOS ORIGINALES AIRLESS',
      etiquetaFase: 'FASE 2 · ENTREGA PROGRAMADA',
      resumen:
        'Estamos integrando el catálogo detallado de pistolas de alta presión, boquillas reversibles RAC X / FFLP y mangueras blindadas BlueShield con especificaciones y compatibilidad por equipo.',
      entregables: [
        'Catálogo completo de pistolas 3600 y 5000 PSI',
        'Guía de compatibilidad de boquillas de carburo',
        'Extensiones aeronáuticas y mangueras BlueShield',
      ],
    },
    repuestos: {
      titulo: 'REPUESTOS OEM & DESPIECES',
      etiquetaFase: 'FASE 2 · ENTREGA PROGRAMADA',
      resumen:
        'Estamos cargando los diagramas de despiece técnico, kits de empaquetaduras V-Packing y buscador por código OEM para cada modelo de pulverizadora DELTA.',
      entregables: [
        'Buscador por código de parte OEM y modelo',
        'Diagramas de bomba, pistón y válvula de cebado',
        'Consulta directa de existencias en bodega',
      ],
    },
    mantenimiento: {
      titulo: 'TALLER & MANTENIMIENTO PREVENTIVO',
      etiquetaFase: 'FASE 2 · ENTREGA PROGRAMADA',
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

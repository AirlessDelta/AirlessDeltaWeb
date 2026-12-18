/**
 * Control centralizado de activación de módulos.
 * Cambia cualquier bandera a `true` o limpia `modulosEnDesarrollo` cuando se habilite la entrega final.
 */
export const featureFlags = {
  carritoCotizacion: true,
  calculadoraBoquillas: false,
  vistaTablaMaquinaria: false,

  // Módulos del menú marcados temporalmente en desarrollo
  modulosEnDesarrollo: {},
};

export function esModuloEnDesarrollo(id) {
  return Boolean(featureFlags.modulosEnDesarrollo[id]);
}

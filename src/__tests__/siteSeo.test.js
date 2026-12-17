import { describe, expect, it } from 'vitest';
import { deltaData } from '../data/deltaData';
import {
  buildStructuredData,
  getCanonicalUrl,
  getRouteIdFromLocation,
  siteOrigin,
  siteRoutes,
} from '../config/siteSeo';

describe('SEO y rutas del sitio', () => {
  it('usa el dominio público como origen canónico', () => {
    expect(siteOrigin).toBe('https://airlessdelta.com');
  });

  it('resuelve las rutas limpias y conserva enlaces antiguos con hash', () => {
    expect(getRouteIdFromLocation('/maquinaria/')).toBe('maquinaria');
    expect(getRouteIdFromLocation('/maquinaria')).toBe('maquinaria');
    expect(getRouteIdFromLocation('/', '#repuestos')).toBe('repuestos');
    expect(getCanonicalUrl('aplicaciones')).toBe(`${siteOrigin}/tipo-de-proyectos/`);
  });

  it('no incluye en indexación las secciones que siguen en desarrollo', () => {
    expect(siteRoutes.accesorios.indexable).toBe(false);
    expect(siteRoutes.mantenimiento.indexable).toBe(false);
    expect(siteRoutes.maquinaria.indexable).toBe(true);
  });

  it('incluye el catálogo verificado en el esquema de maquinaria sin inventar precios', () => {
    const data = buildStructuredData('maquinaria');
    const webpage = data['@graph'].find((item) => item['@type'] === 'WebPage');
    const products = webpage.mainEntity.itemListElement.map((entry) => entry.item);

    expect(products).toHaveLength(
      deltaData.maquinas.length + deltaData.equiposEspeciales.length
    );
    expect(products[0].name).toBe(deltaData.maquinas[0].nombre);
    expect(products[0]).not.toHaveProperty('offers');
  });

  it('incluye Airlessdelta en los metadatos y datos estructurados', () => {
    const data = buildStructuredData('inicio');
    const org = data['@graph'].find((item) => item['@type'] === 'Organization');
    const website = data['@graph'].find((item) => item['@type'] === 'WebSite');

    expect(siteRoutes.inicio.title).toContain('Airlessdelta');
    expect(org.alternateName).toContain('Airlessdelta');
    expect(org.logo).toMatchObject({
      '@type': 'ImageObject',
      url: 'https://airlessdelta.com/img/logo-delta.png',
      width: 788,
      height: 788,
    });
    expect(website.alternateName).toBe('Airlessdelta');
  });

  it('incluye palabras clave comerciales relevantes en cada ruta indexable', () => {
    expect(siteRoutes.inicio.keywords).toContain('máquinas airless en El Salvador');
    expect(siteRoutes.maquinaria.keywords).toContain('catalogo maquinaria airless DELTA');
    expect(siteRoutes.repuestos.keywords).toContain('repuestos originales DELTA');
    expect(siteRoutes.aplicaciones.keywords).toContain('aplicaciones airless El Salvador');
    expect(siteRoutes.contacto.keywords).toContain('cotizar máquina airless El Salvador');
  });
});

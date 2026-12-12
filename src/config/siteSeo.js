import { deltaData } from '../data/deltaData.js';
import { siteOrigin } from './siteOrigin.js';

export { siteOrigin };
export const socialImage = `${siteOrigin}/img/hero/hero-airless.webp`;
const siteDescription =
  'Maquinaria de pulverización airless, accesorios y repuestos DELTA para pintura y recubrimientos profesionales en El Salvador. Solicita asesoría y cotiza.';

export const siteRoutes = {
  inicio: {
    path: '/',
    title: 'Maquinaria Airless Industrial en El Salvador | DELTA',
    description: siteDescription,
    indexable: true,
  },
  maquinaria: {
    path: '/maquinaria/',
    title: 'Equipos de Pulverización Airless | Maquinaria DELTA',
    description:
      'Compara maquinaria DELTA de pulverización airless para pintura y recubrimientos profesionales. Revisa modelos y especificaciones y solicita cotización.',
    indexable: true,
  },
  accesorios: {
    path: '/accesorios/',
    title: 'Accesorios Airless | DELTA',
    description: 'Accesorios para equipos de pulverización airless DELTA.',
    indexable: false,
  },
  repuestos: {
    path: '/repuestos/',
    title: 'Repuestos para Equipos Airless | DELTA',
    description:
      'Consulta información de repuestos para maquinaria airless DELTA y solicita ayuda para identificar la pieza adecuada.',
    indexable: true,
  },
  aplicaciones: {
    path: '/tipo-de-proyectos/',
    title: 'Aplicaciones y Tipos de Proyectos Airless | DELTA',
    description:
      'Conoce aplicaciones de pulverización airless y equipos DELTA para proyectos residenciales, comerciales e industriales.',
    indexable: true,
  },
  mantenimiento: {
    path: '/mantenimiento/',
    title: 'Mantenimiento de Equipos Airless | DELTA',
    description: 'Información de mantenimiento para equipos de pulverización airless DELTA.',
    indexable: false,
  },
  nosotros: {
    path: '/nosotros/',
    title: 'DELTA Industrial Spray Machines | Nosotros',
    description:
      'Conoce DELTA Industrial Spray Machines y su oferta de maquinaria de pulverización airless para profesionales.',
    indexable: true,
  },
  contacto: {
    path: '/contacto/',
    title: 'Cotiza Maquinaria Airless en El Salvador | Contacto DELTA',
    description:
      'Solicita información o cotiza maquinaria de pulverización airless DELTA para tu proyecto en El Salvador.',
    indexable: true,
  },
};

export const getRouteIdFromLocation = (pathname, hash = '') => {
  const normalizedPath = pathname === '/' ? '/' : `/${pathname.split('/').filter(Boolean).join('/')}/`;
  const legacyHash = hash.replace(/^#/, '');

  if (normalizedPath === '/' && legacyHash && siteRoutes[legacyHash]) return legacyHash;

  const pathMatch = Object.entries(siteRoutes).find(([, route]) => route.path === normalizedPath);
  if (pathMatch) return pathMatch[0];

  if (legacyHash && siteRoutes[legacyHash]) return legacyHash;

  return 'inicio';
};

export const getCanonicalUrl = (routeId) =>
  `${siteOrigin}${siteRoutes[routeId]?.path ?? siteRoutes.inicio.path}`;

export const buildStructuredData = (routeId) => {
  const page = siteRoutes[routeId] ?? siteRoutes.inicio;
  const webpage = {
    '@type': 'WebPage',
    '@id': `${getCanonicalUrl(routeId)}#webpage`,
    url: getCanonicalUrl(routeId),
    name: page.title,
    description: page.description,
    inLanguage: 'es-SV',
    isPartOf: { '@id': `${siteOrigin}/#website` },
  };

  if (routeId === 'maquinaria') {
    const catalogProducts = [...deltaData.maquinas, ...deltaData.equiposEspeciales];
    webpage.mainEntity = {
      '@type': 'ItemList',
      itemListElement: catalogProducts.map((maquina, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: maquina.nombre,
          brand: { '@type': 'Brand', name: 'DELTA' },
          ...(maquina.subtitulo && { description: maquina.subtitulo }),
          ...(maquina.imagen && { image: `${siteOrigin}${maquina.imagen}` }),
        },
      })),
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteOrigin}/#organization`,
        name: 'DELTA Industrial Spray Machines',
        url: `${siteOrigin}/`,
        logo: `${siteOrigin}/img/logo-delta.png`,
      },
      {
        '@type': 'WebSite',
        '@id': `${siteOrigin}/#website`,
        url: `${siteOrigin}/`,
        name: 'DELTA Industrial Spray Machines',
        inLanguage: 'es-SV',
        publisher: { '@id': `${siteOrigin}/#organization` },
      },
      webpage,
    ],
  };
};

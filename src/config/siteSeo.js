import { deltaData } from '../data/deltaData.js';
import { siteOrigin } from './siteOrigin.js';

export { siteOrigin };
export const socialImage = `${siteOrigin}/img/hero/hero-airless.webp`;
export const siteName = 'Airlessdelta · DELTA Industrial Spray Machines';
export const socialImageAlt =
  'Airlessdelta — Maquinaria de pulverización airless DELTA en El Salvador';
const siteDescription =
  'Airlessdelta: Maquinaria de pulverización airless DELTA, accesorios y repuestos para pintura y recubrimientos profesionales en El Salvador. Solicita asesoría y cotiza.';

export const siteRoutes = {
  inicio: {
    path: '/',
    title: 'Airlessdelta | Maquinaria Airless Industrial en El Salvador — DELTA',
    description: siteDescription,
    indexable: true,
  },
  maquinaria: {
    path: '/maquinaria/',
    title: 'Equipos de Pulverización Airless | Maquinaria Airlessdelta — DELTA',
    description:
      'Compara maquinaria Airlessdelta (DELTA) de pulverización airless para pintura y recubrimientos profesionales en El Salvador. Revisa modelos y especificaciones y cotiza.',
    indexable: true,
  },
  accesorios: {
    path: '/accesorios/',
    title: 'Accesorios Airless | Airlessdelta — DELTA',
    description: 'Accesorios para equipos de pulverización airless DELTA en Airlessdelta.',
    indexable: false,
  },
  repuestos: {
    path: '/repuestos/',
    title: 'Repuestos para Equipos Airless | Airlessdelta — DELTA',
    description:
      'Consulta información de repuestos originales para maquinaria airless DELTA en Airlessdelta y solicita ayuda para identificar la pieza adecuada.',
    indexable: true,
  },
  aplicaciones: {
    path: '/tipo-de-proyectos/',
    title: 'Aplicaciones y Tipos de Proyectos Airless | Airlessdelta — DELTA',
    description:
      'Conoce aplicaciones de pulverización airless y equipos DELTA en Airlessdelta para proyectos residenciales, comerciales e industriales.',
    indexable: true,
  },
  mantenimiento: {
    path: '/mantenimiento/',
    title: 'Mantenimiento de Equipos Airless | Airlessdelta — DELTA',
    description: 'Información de mantenimiento para equipos de pulverización airless DELTA.',
    indexable: false,
  },
  nosotros: {
    path: '/nosotros/',
    title: 'Airlessdelta | DELTA Industrial Spray Machines — Nosotros',
    description:
      'Conoce Airlessdelta (DELTA Industrial Spray Machines) y Grupo Partes: maquinaria de pulverización airless para profesionales en El Salvador.',
    indexable: true,
  },
  contacto: {
    path: '/contacto/',
    title: 'Cotiza Maquinaria Airless en El Salvador | Contacto Airlessdelta',
    description:
      'Solicita información o cotiza maquinaria de pulverización airless DELTA con Airlessdelta para tu proyecto en El Salvador.',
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

  const graph = [
    {
      '@type': 'Organization',
      '@id': `${siteOrigin}/#organization`,
      name: 'DELTA Industrial Spray Machines',
      alternateName: ['Airlessdelta', 'Airless DELTA', 'DELTA El Salvador'],
      url: `${siteOrigin}/`,
      logo: `${siteOrigin}/img/logo-delta.png`,
      description: siteDescription,
      telephone: deltaData.empresa.telefonoFijo,
      email: deltaData.empresa.email,
      areaServed: {
        '@type': 'Country',
        name: 'El Salvador',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Pasatiempo Norte, Local C-4, Lourdes Colón',
        addressLocality: 'Lourdes Colón',
        addressRegion: 'La Libertad',
        addressCountry: 'SV',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteOrigin}/#website`,
      url: `${siteOrigin}/`,
      name: siteName,
      alternateName: 'Airlessdelta',
      inLanguage: 'es-SV',
      publisher: { '@id': `${siteOrigin}/#organization` },
    },
    webpage,
  ];

  if (routeId !== 'inicio') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Inicio',
          item: `${siteOrigin}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.title,
          item: getCanonicalUrl(routeId),
        },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
};

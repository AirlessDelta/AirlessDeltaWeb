import { deltaData } from '../data/deltaData.js';
import { siteOrigin } from './siteOrigin.js';

export { siteOrigin };
export const socialImage = `${siteOrigin}/img/hero/hero-airless.webp`;
export const siteName = 'Airlessdelta · DELTA Industrial Spray Machines';
export const socialImageAlt =
  'Airlessdelta — Maquinaria de pulverización airless DELTA en El Salvador';
const siteDescription =
  'Airlessdelta: venta y asesoría de máquinas airless en El Salvador, además de pulverizadores para pintura, rociadoras de mortero, bombas de concreto y mantenimiento.';

export const siteRoutes = {
  inicio: {
    path: '/',
    title: 'Airlessdelta | Máquinas Airless Industriales DELTA en El Salvador',
    description: siteDescription,
    keywords:
      'Airlessdelta, máquinas airless en El Salvador, maquina airless El Salvador, maquinaria airless El Salvador, máquinas para pintar sin aire, pulverizadora airless, equipos airless DELTA, venta de máquinas airless, comprar máquina airless, equipo para pintura industrial, equipo para pintura arquitectónica, rociadora de mortero, bomba de concreto, pintura de tráfico vial, impermeabilización airless, epóxico airless, pistolas boquillas y mangueras airless, repuestos originales airless, mantenimiento airless, Grupo Partes, distribuidor DELTA El Salvador, DELTA 395 XR, DELTA 495 XR, DELTA 1095 XP, DELTA Mark V, DELTA GMAX 7900',
    indexable: true,
  },
  maquinaria: {
    path: '/maquinaria/',
    title: 'Catálogo de Maquinaria Airless DELTA | Airlessdelta El Salvador',
    description:
      'Compra máquinas airless eléctricas Brushless, equipos a gasolina Honda, pintura de tráfico vial, rociadoras de mortero y bombas de concreto DELTA en El Salvador. Cotiza en Airlessdelta.',
    keywords:
      'catalogo maquinaria airless DELTA, comprar máquina airless El Salvador, maquina pulverizadora de pintura, pulverizadora eléctrica Brushless, equipo airless a gasolina Honda, DELTA Ultra Max II 395 XR, DELTA 495 XR, DELTA 1095 XP, DELTA Mark V, DELTA Mark X, DELTA GMAX II 7900, DELTA GH 933, pulidora de boquillas, equipo naval King 74:1, pintura de tráfico H20-1, pintura vial H20-4, rociadora de mortero DT-311, DT-511, DT-711, bomba de concreto DT-5500, DT-7500, cotizar equipos airless',
    indexable: true,
  },
  accesorios: {
    path: '/accesorios/',
    title: 'Accesorios Airless: Pistolas, Boquillas y Mangueras | Airlessdelta',
    description:
      'Encuentra pistolas airless de alta presión, boquillas reversibles RAC X y FFLP, mangueras blindadas, lanzas, extensiones y filtros compatibles con equipos DELTA en El Salvador.',
    keywords:
      'accesorios airless El Salvador, comprar pistola airless, pistola pulverizadora alta presión, boquilla airless reversibles RAC X, boquilla FFLP, boquilla 515 airless, manguera airless alta presión, lanza airless, extensión de pistola airless, filtro de succión airless, acople airless, accesorios para máquina DELTA, Airlessdelta',
    indexable: false,
  },
  repuestos: {
    path: '/repuestos/',
    title: 'Repuestos Originales Airless DELTA en El Salvador | Airlessdelta',
    description:
      'Repuestos originales DELTA y despieces oficiales para 395 XR, 495 XR, 1095 XP, Mark V y Mark X: V-packing, pistones, camisas, válvulas, filtros y tarjetas de control en El Salvador.',
    keywords:
      'repuestos airless El Salvador, repuestos originales DELTA, empaquetaduras V-packing airless, kit de sellos airless, pistón de bomba airless, camisa de bomba, válvula de carburo, filtro de pintura airless, despiece DELTA 395 XR, despiece DELTA 495 XR, repuestos 1095 XP, repuestos Mark V, repuestos Mark X, repuestos motor airless, tarjeta SmartControl, Airlessdelta',
    indexable: true,
  },
  aplicaciones: {
    path: '/tipo-de-proyectos/',
    title: 'Aplicaciones Airless: Construcción, Vial, Madera e Industria | Airlessdelta',
    description:
      'Soluciones airless DELTA para pintura de drywall y fachadas, estructuras metálicas, carpintería, impermeabilización, pisos epóxicos, mortero y señalización vial en El Salvador.',
    keywords:
      'aplicaciones airless El Salvador, pintura airless para drywall, pintar fachadas con airless, pintura de estructuras metálicas, protección anticorrosiva, pintura de muebles y madera, aplicación de masilla, impermeabilización de techos airless, recubrimiento epóxico, pintura de pisos industriales, señalización vial pintura de tráfico, recubrimiento de puentes, rociado de mortero, Airlessdelta',
    indexable: true,
  },
  mantenimiento: {
    path: '/mantenimiento/',
    title: 'Mantenimiento y Taller Técnico Airless DELTA | Airlessdelta',
    description:
      'Servicio de mantenimiento preventivo y reparación de máquinas airless DELTA en El Salvador: diagnóstico, cambio de sellos, pruebas hidráulicas y calibración de equipos Brushless.',
    keywords:
      'mantenimiento máquina airless El Salvador, reparación pulverizadora airless, taller técnico DELTA, servicio técnico airless, cambio de empaquetaduras V-packing, reparación bomba airless, motor Brushless airless, banco de pruebas 3300 PSI, calibración SmartControl, mantenimiento preventivo, repuestos y servicio técnico, Airlessdelta',
    indexable: false,
  },
  nosotros: {
    path: '/nosotros/',
    title: 'Airlessdelta | Grupo Partes — Distribuidor DELTA en El Salvador',
    description:
      'Conoce Airlessdelta y Grupo Partes, distribuidor autorizado de maquinaria airless DELTA, repuestos originales, asistencia técnica y demostraciones en Lourdes Colón desde 2010.',
    keywords:
      'Grupo Partes El Salvador, Airlessdelta nosotros, distribuidor autorizado DELTA El Salvador, distribuidor maquinaria airless, importador equipos de pintura, repuestos originales DELTA, taller técnico Lourdes Colón, bodega Complejo Pasatiempo Norte, equipo de venta y servicio en La Libertad, demostraciones airless',
    indexable: true,
  },
  contacto: {
    path: '/contacto/',
    title: 'Cotizar Maquinaria Airless DELTA en El Salvador | Airlessdelta',
    description:
      'Solicita cotización de máquinas airless, equipos para pintura, rociadoras de mortero, bombas de concreto y repuestos DELTA en El Salvador por WhatsApp o correo.',
    keywords:
      'cotizar máquina airless El Salvador, cotizar equipo de pintura airless, contacto Airlessdelta, WhatsApp Airless DELTA, comprar pulverizadora airless El Salvador, cotizar repuestos DELTA, cotización bomba de concreto, cotización rociadora de mortero, ventas@airlessdelta.com, Grupo Partes Lourdes Colón',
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
      logo: {
        '@type': 'ImageObject',
        url: `${siteOrigin}/img/logo-delta.png`,
        width: 788,
        height: 788,
      },
      description: siteDescription,
      telephone: deltaData.empresa.telefonoFijo,
      email: deltaData.empresa.email,
      areaServed: {
        '@type': 'Country',
        name: 'El Salvador',
      },
      knowsAbout: [
        'Pulverización airless industrial',
        'Máquinas para pintar airless',
        'Equipos de pintura sin aire',
        'Rociadoras de mortero y cemento',
        'Bombas de concreto',
        'Pintura de tráfico y señalización vial',
        'Repuestos y mantenimiento airless',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: deltaData.empresa.celularWhatsapp,
        contactType: 'sales',
        areaServed: 'SV',
        availableLanguage: 'Spanish',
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

  if (routeId === 'inicio') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Dónde comprar máquinas pulverizadoras airless DELTA en El Salvador?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `Airlessdelta distribuye maquinaria industrial DELTA en El Salvador a través de Grupo Partes, ubicado en ${deltaData.empresa.direccion}. Puedes cotizar al ${deltaData.empresa.celularWhatsapp} o ${deltaData.empresa.telefonoFijo}.`,
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué modelos de maquinaria airless DELTA ofrece Airlessdelta?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Contamos con línea eléctrica Brushless (395 XR, 495 XR, 1095 XP, Mark V, Mark X), línea a gasolina Honda (GMAX II 7900, GH 933), línea neumática naval (King 74:1), pintura de tráfico vial (H20-1, H20-4), rociadoras de mortero (DT-311, DT-511, DT-711) y bombas de concreto (DT-5500, DT-7500).',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cuentan con repuestos originales y soporte técnico airless?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí. En Airlessdelta disponemos de repuestos para series 395-495 XR y 1095 XP / Mark V / Mark X, asesoría técnica y mantenimiento preventivo en El Salvador.',
          },
        },
      ],
    });
  }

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

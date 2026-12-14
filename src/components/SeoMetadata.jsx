import { useEffect } from 'react';
import {
  buildStructuredData,
  getCanonicalUrl,
  siteName,
  siteRoutes,
  socialImage,
  socialImageAlt,
} from '../config/siteSeo';

const setMetaContent = (attribute, name, content) => {
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

export default function SeoMetadata({ routeId }) {
  useEffect(() => {
    const page = siteRoutes[routeId] ?? siteRoutes.inicio;
    const canonicalUrl = getCanonicalUrl(routeId);

    document.title = page.title;
    setMetaContent('name', 'description', page.description);
    if (page.keywords) {
      setMetaContent('name', 'keywords', page.keywords);
    }
    setMetaContent('name', 'robots', page.indexable ? 'index, follow' : 'noindex, follow');
    setMetaContent('property', 'og:title', page.title);
    setMetaContent('property', 'og:description', page.description);
    setMetaContent('property', 'og:site_name', siteName);
    setMetaContent('property', 'og:type', 'website');
    setMetaContent('property', 'og:locale', 'es_SV');
    setMetaContent('property', 'og:url', canonicalUrl);
    setMetaContent('property', 'og:image', socialImage);
    setMetaContent('property', 'og:image:alt', socialImageAlt);
    setMetaContent('name', 'twitter:card', 'summary_large_image');
    setMetaContent('name', 'twitter:title', page.title);
    setMetaContent('name', 'twitter:description', page.description);
    setMetaContent('name', 'twitter:image', socialImage);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let structuredData = document.head.querySelector('script[type="application/ld+json"]');
    if (!structuredData) {
      structuredData = document.createElement('script');
      structuredData.type = 'application/ld+json';
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify(buildStructuredData(routeId));
  }, [routeId]);

  return null;
}

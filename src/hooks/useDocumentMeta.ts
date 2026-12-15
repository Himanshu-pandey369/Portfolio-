import { useEffect } from 'react';
import { getMetaForPath, getSiteUrl } from '@/config/site';

function upsertMetaTag(
  selector: string,
  attrs: Record<string, string>,
  content: string
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    for (const [key, value] of Object.entries(attrs)) {
      element.setAttribute(key, value);
    }
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function useDocumentMeta(pathname: string) {
  useEffect(() => {
    const meta = getMetaForPath(pathname);
    const siteUrl = getSiteUrl();
    const isNotFound = meta.path === '/404';
    const canonicalUrl = siteUrl && !isNotFound ? `${siteUrl}${meta.path}` : '';
    const imageUrl = siteUrl ? `${siteUrl}${meta.image}` : meta.image;

    document.title = meta.title;

    upsertMetaTag('meta[name="description"]', { name: 'description' }, meta.description);
    upsertMetaTag('meta[property="og:type"]', { property: 'og:type' }, meta.ogType);
    upsertMetaTag('meta[property="og:title"]', { property: 'og:title' }, meta.title);
    upsertMetaTag(
      'meta[property="og:description"]',
      { property: 'og:description' },
      meta.description
    );
    upsertMetaTag('meta[property="og:image"]', { property: 'og:image' }, imageUrl);
    upsertMetaTag(
      'meta[property="og:image:alt"]',
      { property: 'og:image:alt' },
      meta.imageAlt
    );

    if (canonicalUrl) {
      upsertCanonical(canonicalUrl);
      upsertMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
    }

    upsertMetaTag(
      'meta[name="twitter:card"]',
      { name: 'twitter:card' },
      'summary_large_image'
    );
    upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
    upsertMetaTag(
      'meta[name="twitter:description"]',
      { name: 'twitter:description' },
      meta.description
    );
    upsertMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }, imageUrl);
    upsertMetaTag(
      'meta[name="twitter:image:alt"]',
      { name: 'twitter:image:alt' },
      meta.imageAlt
    );

    if (isNotFound) {
      upsertMetaTag('meta[name="robots"]', { name: 'robots' }, 'noindex, follow');
    } else {
      const robotsTag = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
      if (robotsTag) {
        robotsTag.remove();
      }
    }
  }, [pathname]);
}
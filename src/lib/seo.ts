import seoData from '../data/seo.json';
import { absoluteUrl, site } from '../config';

export type SeoRoute = {
  path: string;
  title: string;
  description: string;
  type?: string;
  priority?: string;
  changefreq?: string;
  lastmod?: string;
  noindex?: boolean;
  article?: { published: string; section?: string; author?: string };
};

export const seoRoutes = seoData.routes as SeoRoute[];

function normalize(pathname: string) {
  let p = pathname.split('?')[0].split('#')[0] || '/';
  if (!p.startsWith('/')) p = `/${p}`;
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p || '/';
}

export function getRouteSeo(pathname: string): SeoRoute | undefined {
  const p = normalize(pathname);
  return seoRoutes.find((r) => r.path === p);
}

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
  if (!el) {
    if (selector.startsWith('link')) {
      el = document.createElement('link');
      const rel = selector.match(/rel="([^"]+)"/)?.[1] ?? 'canonical';
      el.setAttribute('rel', rel);
    } else {
      el = document.createElement('meta');
      const name = selector.match(/name="([^"]+)"/)?.[1];
      const property = selector.match(/property="([^"]+)"/)?.[1];
      if (name) el.setAttribute('name', name);
      if (property) el.setAttribute('property', property);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function upsertNamedMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function clearNamedMeta(attr: 'name' | 'property', key: string) {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
}

/** Mirrors the Organization + WebSite + Article graph that scripts/prerender-meta.mjs writes at build time. */
function structuredData(meta: SeoRoute, url: string, isNotFound: boolean) {
  const origin = site.url;
  const graph: Record<string, unknown>[] = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${origin}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url: `${origin}/`,
      logo: `${origin}/og.jpg`,
      image: `${origin}/og.jpg`,
      email: site.email,
      description:
        'Creative growth studio for ambitious consumer brands. Strategy, creative, performance media and digital experiences.',
      areaServed: 'Worldwide',
      priceRange: '$$$',
      sameAs: site.socials.map((s) => s.href),
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: `${origin}/`,
      name: site.name,
      publisher: { '@id': `${origin}/#organization` },
      inLanguage: 'en',
    },
  ];
  if (meta.type === 'article' && meta.article && !isNotFound) {
    graph.push({
      '@type': meta.path.startsWith('/work/') ? 'Article' : 'BlogPosting',
      '@id': `${url}#article`,
      headline: meta.title.replace(/ \| KINETIQ$/, ''),
      description: meta.description,
      datePublished: meta.article.published,
      dateModified: meta.article.published,
      articleSection: meta.article.section,
      author: meta.article.author ? { '@type': 'Person', name: meta.article.author } : { '@id': `${origin}/#organization` },
      publisher: { '@id': `${origin}/#organization` },
      image: `${origin}/og.jpg`,
      mainEntityOfPage: url,
      isPartOf: { '@id': `${origin}/#website` },
      inLanguage: 'en',
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Keeps title, description, canonical, social, article and structured-data tags in sync during client-side navigation. */
export function applyRouteSeo(pathname: string) {
  if (typeof document === 'undefined') return;
  const matched = getRouteSeo(pathname);
  const isNotFound = !matched;
  const meta =
    matched ??
    seoRoutes.find((r) => r.path === '/404') ?? {
      path: '/404',
      title: 'Page not found | KINETIQ',
      description: 'The page you are looking for doesn’t exist. Explore KINETIQ’s work, services and insights instead.',
      noindex: true,
    };
  const url = absoluteUrl(meta.path);
  const ogImage = `${site.url}/og.jpg`;
  const noindex = isNotFound || Boolean(meta.noindex);
  document.title = meta.title;

  setMeta('meta[name="description"]', 'content', meta.description);
  if (isNotFound) {
    document.head.querySelector('link[rel="canonical"]')?.remove();
  } else {
    setMeta('link[rel="canonical"]', 'href', url);
  }
  setMeta('meta[name="robots"]', 'content', noindex ? 'noindex, follow' : 'index, follow');
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:url"]', 'content', isNotFound ? `${site.url}/404.html` : url);
  setMeta('meta[property="og:type"]', 'content', meta.type === 'article' ? 'article' : 'website');
  setMeta('meta[property="og:site_name"]', 'content', site.name);
  setMeta('meta[property="og:image"]', 'content', ogImage);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);
  setMeta('meta[name="twitter:image"]', 'content', ogImage);

  // Article-specific metadata — added for posts/case studies, removed everywhere else.
  if (meta.type === 'article' && meta.article) {
    upsertNamedMeta('property', 'article:published_time', meta.article.published);
    if (meta.article.section) upsertNamedMeta('property', 'article:section', meta.article.section);
    else clearNamedMeta('property', 'article:section');
    if (meta.article.author) upsertNamedMeta('property', 'article:author', meta.article.author);
    else clearNamedMeta('property', 'article:author');
  } else {
    clearNamedMeta('property', 'article:published_time');
    clearNamedMeta('property', 'article:section');
    clearNamedMeta('property', 'article:author');
  }

  // Structured data: one managed JSON-LD block, kept identical to the build-time version.
  let script = document.head.querySelector<HTMLScriptElement>('script#route-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'route-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(structuredData(meta, isNotFound ? `${site.url}/` : url, isNotFound));
}

import siteData from '../data/site.json';
import { buildCanonicalUrl } from './seo';

export interface BreadcrumbInput {
  label: string;
  href?: string;
}

export interface FaqInput {
  q: string;
  a: string;
}

export interface VideoSchemaInput {
  name: string;
  description: string;
  thumbnailPath: string;
  contentPath: string;
  uploadDate?: string;
  duration?: string;
}

export interface ProductSchemaInput {
  name: string;
  description: string;
  pathname: string;
  sku: string;
  images: string[];
  category?: string;
  properties?: Array<{ name: string; value: string }>;
}

export interface HowToStepInput {
  name: string;
  text: string;
  imagePath?: string;
}

export interface HowToSchemaInput {
  name: string;
  description: string;
  pathname: string;
  steps: HowToStepInput[];
  tools?: string[];
  supplies?: string[];
}

export interface CollectionItemInput {
  name: string;
  urlPath: string;
  description?: string;
}

export function toAbsoluteAssetUrl(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) {
    return assetPath;
  }
  const base = siteData.siteUrl.replace(/\/+$/, '');
  const clean = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${base}${clean}`;
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const base = siteData.siteUrl.replace(/\/+$/, '');
  return {
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: siteData.brandName,
    url: `${base}/`,
    description:
      'Aftermarket automotive PDLC smart film supplier providing standardized kits, unwatermarked installation documentation, and B2B support for tint shops, van upfitters, and distributors.',
    logo: toAbsoluteAssetUrl('/images/demo-v2/hero-car.jpg'),
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  const base = siteData.siteUrl.replace(/\/+$/, '');
  return {
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: `${base}/`,
    name: siteData.brandName,
    inLanguage: siteData.defaultLanguage,
    publisher: { '@id': `${base}/#organization` },
  };
}

export function buildWebPageSchema(input: {
  title: string;
  description: string;
  pathname: string;
  imagePath?: string;
  dateModified?: string;
}): Record<string, unknown> {
  const base = siteData.siteUrl.replace(/\/+$/, '');
  const url = buildCanonicalUrl(input.pathname);
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: input.title,
    description: input.description,
    inLanguage: siteData.defaultLanguage,
    isPartOf: { '@id': `${base}/#website` },
    ...(input.imagePath ? { primaryImageOfPage: toAbsoluteAssetUrl(input.imagePath) } : {}),
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
  };
}

export function buildBreadcrumbSchema(
  items: BreadcrumbInput[],
  currentPathname: string
): Record<string, unknown> {
  const currentUrl = buildCanonicalUrl(currentPathname);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${currentUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: item.href ? buildCanonicalUrl(item.href) : currentUrl,
    })),
  };
}

export function buildFaqSchema(faqs: FaqInput[], pathname: string): Record<string, unknown> {
  const url = buildCanonicalUrl(pathname);
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

export function buildVideoSchema(input: VideoSchemaInput): Record<string, unknown> {
  return {
    '@type': 'VideoObject',
    name: input.name,
    description: input.description,
    thumbnailUrl: [toAbsoluteAssetUrl(input.thumbnailPath)],
    contentUrl: toAbsoluteAssetUrl(input.contentPath),
    uploadDate: input.uploadDate ?? '2026-12-20T00:00:00Z',
    ...(input.duration ? { duration: input.duration } : {}),
  };
}

export function buildProductSchema(input: ProductSchemaInput): Record<string, unknown> {
  const base = siteData.siteUrl.replace(/\/+$/, '');
  const url = buildCanonicalUrl(input.pathname);
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: input.name,
    description: input.description,
    sku: input.sku,
    category: input.category ?? 'Automotive Smart Film Kit',
    url,
    brand: {
      '@type': 'Brand',
      name: siteData.brandName,
    },
    image: input.images.map((img) => toAbsoluteAssetUrl(img)),
    ...(input.properties && input.properties.length > 0
      ? {
          additionalProperty: input.properties.map((prop) => ({
            '@type': 'PropertyValue',
            name: prop.name,
            value: prop.value,
          })),
        }
      : {}),
    isRelatedTo: { '@id': `${base}/#organization` },
  };
}

export function buildHowToSchema(input: HowToSchemaInput): Record<string, unknown> {
  const url = buildCanonicalUrl(input.pathname);
  return {
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: input.name,
    description: input.description,
    inLanguage: siteData.defaultLanguage,
    ...(input.tools && input.tools.length > 0
      ? { tool: input.tools.map((t) => ({ '@type': 'HowToTool', name: t })) }
      : {}),
    ...(input.supplies && input.supplies.length > 0
      ? { supply: input.supplies.map((s) => ({ '@type': 'HowToSupply', name: s })) }
      : {}),
    step: input.steps.map((step, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: step.name,
      text: step.text,
      url: `${url}#step-${idx + 1}`,
      ...(step.imagePath ? { image: toAbsoluteAssetUrl(step.imagePath) } : {}),
    })),
  };
}

export function buildServiceSchema(input: {
  name: string;
  description: string;
  pathname: string;
  serviceType: string;
  audience: string;
}): Record<string, unknown> {
  const base = siteData.siteUrl.replace(/\/+$/, '');
  const url = buildCanonicalUrl(input.pathname);
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url,
    provider: { '@id': `${base}/#organization` },
    audience: {
      '@type': 'BusinessAudience',
      audienceType: input.audience,
    },
  };
}

export function buildCollectionPageSchema(input: {
  name: string;
  description: string;
  pathname: string;
  items: CollectionItemInput[];
}): Record<string, unknown> {
  const base = siteData.siteUrl.replace(/\/+$/, '');
  const url = buildCanonicalUrl(input.pathname);
  return {
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: siteData.defaultLanguage,
    isPartOf: { '@id': `${base}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: input.items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: buildCanonicalUrl(item.urlPath),
        ...(item.description ? { description: item.description } : {}),
      })),
    },
  };
}

export function wrapGraph(nodes: Array<Record<string, unknown> | null | undefined>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter((n): n is Record<string, unknown> => Boolean(n)),
  };
}

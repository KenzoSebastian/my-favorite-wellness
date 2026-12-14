import type { Locale } from '../data/navigation';
import { BRAND, SITE_CONTACT, SITE_SEO } from '../data/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildOrganizationJsonLd(siteUrl: string, locale: Locale): Record<string, unknown> {
  const origin = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND.fullName,
    url: origin,
    description: SITE_SEO[locale].homeDescription,
    email: SITE_CONTACT.email,
    sameAs: [SITE_CONTACT.instagramUrl],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: `+${SITE_CONTACT.whatsappNumber}`,
      availableLanguage: ['English', 'Indonesian'],
    },
  };
}

export function buildArticleJsonLd(params: {
  siteUrl: string;
  url: string;
  title: string;
  description: string;
  imageUrl?: string;
  publishedAt: Date;
  updatedAt?: Date;
  locale: Locale;
}): Record<string, unknown> {
  const origin = params.siteUrl.replace(/\/+$/, '');
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.title,
    description: params.description,
    mainEntityOfPage: params.url,
    inLanguage: params.locale === 'id' ? 'id-ID' : 'en-US',
    datePublished: params.publishedAt.toISOString(),
    dateModified: (params.updatedAt ?? params.publishedAt).toISOString(),
    author: {
      '@type': 'Organization',
      name: BRAND.fullName,
      url: origin,
    },
    publisher: {
      '@type': 'Organization',
      name: BRAND.fullName,
      url: origin,
    },
  };

  if (params.imageUrl) {
    schema.image = params.imageUrl;
  }

  return schema;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

import type { Locale } from '../data/navigation';

export function getLocalizedHomePath(locale: Locale, hash?: string): string {
  const base = locale === 'id' ? '/id/' : '/';
  if (!hash) {
    return base;
  }
  const cleanHash = hash.replace(/^#/, '');
  return `${base}#${cleanHash}`;
}

export function getJournalIndexPath(locale: Locale): string {
  return locale === 'id' ? '/id/healthy-aging/' : '/healthy-aging/';
}

export function getArticleDetailPath(locale: Locale, slug: string): string {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
  return `${getJournalIndexPath(locale)}${cleanSlug}/`;
}

export function resolveNavHref(path: string, hash?: string): string {
  if (!hash) {
    return path;
  }
  const cleanHash = hash.replace(/^#/, '');
  return `${path}#${cleanHash}`;
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') {
    return '/';
  }
  const withLeading = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function normalizePathWithSuffix(path: string): string {
  const match = path.match(/^([^?#]+)([?#].*)?$/);
  const rawPath = match?.[1] ?? path;
  const suffix = match?.[2] ?? '';
  return `${normalizePathname(rawPath)}${suffix}`;
}

export function getSwitchLanguageHref(
  currentPathname: string,
  targetLocale: Locale,
  alternatePaths?: Partial<Record<Locale, string>>
): string {
  const explicitTarget = alternatePaths?.[targetLocale];
  if (explicitTarget) {
    return normalizePathWithSuffix(explicitTarget);
  }

  const normalized = currentPathname.replace(/\/+$/, '') || '/';
  if (normalized === '/healthy-aging' || normalized === '/id/healthy-aging') {
    return getJournalIndexPath(targetLocale);
  }

  if (normalized.startsWith('/healthy-aging/') || normalized.startsWith('/id/healthy-aging/')) {
    return getJournalIndexPath(targetLocale);
  }

  return getLocalizedHomePath(targetLocale);
}

export function buildHreflangUrls(
  siteUrl: string,
  canonicalPath: string,
  alternatePaths?: Partial<Record<Locale, string>>
): {
  canonicalUrl: string;
  enUrl?: string;
  idUrl?: string;
  xDefaultUrl?: string;
} {
  const origin = siteUrl.replace(/\/+$/, '');
  const formatUrl = (path: string): string => `${origin}${normalizePathname(path)}`;
  const canonicalUrl = formatUrl(canonicalPath);

  if (alternatePaths) {
    const enUrl = alternatePaths.en ? formatUrl(alternatePaths.en) : undefined;
    const idUrl = alternatePaths.id ? formatUrl(alternatePaths.id) : undefined;
    return {
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
    };
  }

  return {
    canonicalUrl,
    enUrl: canonicalUrl,
    xDefaultUrl: canonicalUrl,
  };
}

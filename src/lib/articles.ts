import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../data/navigation';
import { getArticleDetailPath, getJournalIndexPath } from './i18n';

export type ArticleEntry = CollectionEntry<'articles'>;
export type ArticleCategory =
  | 'fat-loss'
  | 'metabolic-health'
  | 'healthy-aging'
  | 'nutrition'
  | 'muscle-mass';

export const CATEGORY_LABELS: Record<Locale, Record<'all' | ArticleCategory, string>> = {
  en: {
    all: 'All Topics',
    'fat-loss': 'Fat Loss',
    'metabolic-health': 'Metabolic Health',
    'healthy-aging': 'Healthy Aging',
    nutrition: 'Nutrition',
    'muscle-mass': 'Muscle Mass',
  },
  id: {
    all: 'Semua Topik',
    'fat-loss': 'Fat Loss',
    'metabolic-health': 'Metabolic Health',
    'healthy-aging': 'Healthy Aging',
    nutrition: 'Nutrisi',
    'muscle-mass': 'Massa Otot',
  },
};

export function getArticleSlug(entry: Pick<ArticleEntry, 'id'>): string {
  const withoutExtension = entry.id.replace(/\.(md|mdx)$/i, '');
  const segments = withoutExtension.split('/');
  return segments[segments.length - 1] ?? withoutExtension;
}

export async function getPublishedArticles(locale: Locale): Promise<ArticleEntry[]> {
  const entries = await getCollection('articles', ({ data }) => !data.draft && data.locale === locale);
  return entries.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getFeaturedArticles(locale: Locale, limit = 3): Promise<ArticleEntry[]> {
  const all = await getPublishedArticles(locale);
  const featured = all.filter((entry) => entry.data.featured);
  const pool = featured.length >= limit ? featured : [...featured, ...all.filter((e) => !e.data.featured)];
  return pool.slice(0, limit);
}

export async function findTranslatedArticlePath(
  entry: ArticleEntry,
  targetLocale: Locale
): Promise<string | null> {
  if (entry.data.locale === targetLocale) {
    return getArticleDetailPath(targetLocale, getArticleSlug(entry));
  }

  const targetArticles = await getPublishedArticles(targetLocale);
  const match = targetArticles.find(
    (candidate) => candidate.data.translationKey === entry.data.translationKey
  );

  if (match) {
    return getArticleDetailPath(targetLocale, getArticleSlug(match));
  }

  return null;
}

export async function findTranslatedArticleUrl(
  entry: ArticleEntry,
  targetLocale: Locale
): Promise<string> {
  return (await findTranslatedArticlePath(entry, targetLocale)) ?? getJournalIndexPath(targetLocale);
}

export function formatArticleDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date);
}

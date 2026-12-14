export type Locale = 'en' | 'id';

export interface NavItem {
  id: 'home' | 'about' | 'approach' | 'programs' | 'journal' | 'contact';
  label: string;
  path: string;
  hash?: string;
}

export const NAV_ITEMS: Record<Locale, NavItem[]> = {
  en: [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'about', label: 'About Us', path: '/', hash: 'about' },
    { id: 'approach', label: 'Our Approach', path: '/', hash: 'approach' },
    { id: 'programs', label: 'Wellness Programs', path: '/', hash: 'programs' },
    { id: 'journal', label: 'Healthy Aging', path: '/healthy-aging/' },
    { id: 'contact', label: 'Contact', path: '/', hash: 'consultation' },
  ],
  id: [
    { id: 'home', label: 'Beranda', path: '/id/' },
    { id: 'about', label: 'Tentang Kami', path: '/id/', hash: 'about' },
    { id: 'approach', label: 'Pendekatan', path: '/id/', hash: 'approach' },
    { id: 'programs', label: 'Program Wellness', path: '/id/', hash: 'programs' },
    { id: 'journal', label: 'Healthy Aging', path: '/id/healthy-aging/' },
    { id: 'contact', label: 'Kontak', path: '/id/', hash: 'consultation' },
  ],
};

export interface NavUiCopy {
  ctaLabel: string;
  ctaHash: string;
  skipToContent: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  primaryNavAria: string;
  mobileDrawerAria: string;
  mobileNavAria: string;
  languageSwitchAria: string;
  footerQuickLinksTitle: string;
  footerContactTitle: string;
  footerLanguageTitle: string;
}

export const NAV_UI: Record<Locale, NavUiCopy> = {
  en: {
    ctaLabel: 'BOOK A CONSULTATION',
    ctaHash: 'consultation',
    skipToContent: 'Skip to main content',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
    primaryNavAria: 'Primary navigation',
    mobileDrawerAria: 'Mobile navigation menu',
    mobileNavAria: 'Mobile navigation links',
    languageSwitchAria: 'Language switcher',
    footerQuickLinksTitle: 'Navigation',
    footerContactTitle: 'Consultation Desk',
    footerLanguageTitle: 'Language',
  },
  id: {
    ctaLabel: 'JADWALKAN KONSULTASI',
    ctaHash: 'consultation',
    skipToContent: 'Lompat ke konten utama',
    menuOpenLabel: 'Buka menu navigasi',
    menuCloseLabel: 'Tutup menu navigasi',
    primaryNavAria: 'Navigasi utama',
    mobileDrawerAria: 'Menu navigasi mobile',
    mobileNavAria: 'Tautan navigasi mobile',
    languageSwitchAria: 'Pilihan bahasa',
    footerQuickLinksTitle: 'Navigasi',
    footerContactTitle: 'Layanan Konsultasi',
    footerLanguageTitle: 'Bahasa',
  },
};

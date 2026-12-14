import type { Locale } from './navigation';

export const BRAND = {
  shortName: 'MY FAVORITE',
  subTag: 'AGE WELL TRANSFORMATION',
  fullName: 'MY FAVORITE – AGE WELL TRANSFORMATION',
} as const;

// [CLIENT INPUT]: Replace with production domain before launch (keep in sync with astro.config.mjs `site`).
export const SITE_URL = 'https://myfavoritewellness.example';

// [CLIENT INPUT]: Replace placeholder contact values below with official client WhatsApp, email, and social links.
export const SITE_CONTACT = {
  whatsappNumber: '6281200000000',
  displayPhone: '+62 812-0000-0000',
  email: 'hello@myfavoritewellness.example',
  instagramHandle: '@myfavorite.agewell',
  instagramUrl: 'https://instagram.com/myfavorite.agewell',
  consultationHours: {
    en: 'Mon - Sat, 09:00 - 17:00 WIB (By Appointment)',
    id: 'Senin - Sabtu, 09.00 - 17.00 WIB (Sesuai Janji)',
  },
  location: {
    en: 'Jakarta & Online 1-on-1 Sessions',
    id: 'Jakarta & Sesi Personal Daring',
  },
} as const;

export interface FounderProfile {
  eyebrow: string;
  sectionHeading: string;
  name: string;
  roleTitle: string;
  credentials: string;
  shortStory: string;
  philosophyLabel: string;
  philosophy: string;
  originLabel: string;
  originReason: string;
  quote: string;
  imageAlt: string;
}

// [CLIENT INPUT]: Replace placeholder founder name, credentials, story, philosophy, and quote with official client copy.
export const FOUNDER_PROFILE: Record<Locale, FounderProfile> = {
  en: {
    eyebrow: 'FOUNDER & WELLNESS PHILOSOPHY',
    sectionHeading: 'Meet the Guide Behind MY FAVORITE',
    name: 'Founder & Lead Wellness Advisor',
    roleTitle: 'Healthy Aging & Body Transformation Mentor',
    credentials: 'Certified Lifestyle Nutrition & Metabolic Wellness Coach',
    shortStory:
      'After seeing many women in their late thirties and forties struggle with restrictive diets and low energy, I focused on building a calmer, realistic approach to body transformation and everyday vitality.',
    philosophyLabel: 'Wellness Philosophy',
    philosophy:
      'Sustainable fat loss and healthy aging come from working with your physiology through adequate protein, steady metabolic habits, and structured guidance you can keep for life.',
    originLabel: 'Why MY FAVORITE Was Built',
    originReason:
      'MY FAVORITE was created to give women 35 to 55 a trustworthy space for personal consultation, science-informed education, and targeted nutritional support tailored to each individual.',
    quote:
      'Caring for your body after 35 means building strength, steady energy, and daily habits that stay comfortable as the years go by.',
    imageAlt: 'Portrait of the MY FAVORITE founder and wellness mentor in crisp daylight studio lighting',
  },
  id: {
    eyebrow: 'FOUNDER & FILOSOFI WELLNESS',
    sectionHeading: 'Mengenal Pendamping di Balik MY FAVORITE',
    name: 'Founder & Lead Wellness Advisor',
    roleTitle: 'Mentor Healthy Aging & Transformasi Tubuh Wanita',
    credentials: 'Pendamping Nutrisi Gaya Hidup & Kesehatan Metabolisme',
    shortStory:
      'Berawal dari pengamatan terhadap banyak wanita usia akhir 30-an dan 40-an yang kelelahan menjalani diet ketat dengan hasil sementara, saya merancang pendekatan pendampingan yang lebih tenang dan realistis.',
    philosophyLabel: 'Filosofi Wellness',
    philosophy:
      'Pengelolaan lemak tubuh dan penuaan sehat berjalan efektif saat selaras dengan ritme tubuh melalui kecukupan protein, kebiasaan metabolisme stabil, serta panduan personal yang nyaman dijalankan jangka panjang.',
    originLabel: 'Alasan Membangun MY FAVORITE',
    originReason:
      'MY FAVORITE hadir untuk menyediakan ruang konsultasi personal yang terpercaya, edukasi nutrisi berbasis sains, dan rekomendasi dukungan nutrisi yang disesuaikan dengan kebutuhan unik wanita usia 35 hingga 55 tahun.',
    quote:
      'Merawat tubuh di usia 35 ke atas berarti membangun kekuatan otot, kestabilan energi, dan kebiasaan harian yang tetap nyaman dijalani bertahun-tahun ke depan.',
    imageAlt: 'Foto portrait pendiri dan mentor wellness MY FAVORITE dengan pencahayaan studio alami',
  },
};

export const WELLNESS_DISCLAIMER: Record<Locale, string> = {
  en: 'Disclaimer: Information, educational articles, and wellness guidance on MY FAVORITE are provided for general lifestyle education and nutritional support purposes. They do not constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional before making significant changes to your diet, exercise, or supplementation routine. Individual results vary based on lifestyle consistency and personal health factors.',
  id: 'Penafian: Seluruh informasi, artikel edukasi, dan panduan wellness di MY FAVORITE disusun untuk tujuan edukasi gaya hidup sehat serta dukungan nutrisi umum. Konten ini tidak menggantikan saran, diagnosis, maupun penanganan tenaga medis profesional. Konsultasikan dengan dokter atau tenaga kesehatan berkualifikasi sebelum melakukan perubahan pola makan, aktivitas fisik, atau asupan nutrisi secara signifikan. Hasil setiap individu bervariasi.',
};

export const SITE_SEO: Record<
  Locale,
  {
    defaultTitle: string;
    homeDescription: string;
    footerTagline: string;
    copyright: string;
  }
> = {
  en: {
    defaultTitle: 'MY FAVORITE – AGE WELL TRANSFORMATION | Wellness & Healthy Aging for Women 35–55',
    homeDescription:
      'Discover a smarter approach to fat loss, metabolic health, and healthy aging through personalized wellness guidance for women aged 35 to 55.',
    footerTagline:
      'Personalized wellness coaching, metabolic education, and sustainable healthy aging guidance designed for women aged 35 to 55.',
    copyright: '© 2026 MY FAVORITE – AGE WELL TRANSFORMATION. All rights reserved.',
  },
  id: {
    defaultTitle: 'MY FAVORITE – AGE WELL TRANSFORMATION | Pendampingan Wellness & Healthy Aging Wanita 35–55',
    homeDescription:
      'Temukan pendekatan terstruktur untuk pengelolaan lemak tubuh, kesehatan metabolisme, dan penuaan sehat melalui pendampingan wellness personal bagi wanita usia 35–55 tahun.',
    footerTagline:
      'Pendampingan wellness personal, edukasi kesehatan metabolisme, dan panduan healthy aging berkelanjutan bagi wanita usia 35 hingga 55 tahun.',
    copyright: '© 2026 MY FAVORITE – AGE WELL TRANSFORMATION. Seluruh hak cipta dilindungi.',
  },
};

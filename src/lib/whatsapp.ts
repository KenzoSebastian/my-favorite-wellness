import type { Locale } from '../data/navigation';

export interface ConsultationPayload {
  name: string;
  ageRange: string;
  goal: string;
  notes?: string;
}

const ZERO_WIDTH_RE = /[\u200B-\u200D\u2060\uFEFF]/g;
const LONE_SURROGATE_RE =
  /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;

export function sanitizeTextInput(value: string): string {
  return value.replace(ZERO_WIDTH_RE, '').replace(LONE_SURROGATE_RE, '').trim();
}

export function sanitizePhoneDigits(rawPhone: string): string {
  return rawPhone.replace(/\D/g, '');
}

export function buildConsultationMessage(locale: Locale, payload: ConsultationPayload): string {
  const name = sanitizeTextInput(payload.name);
  const ageRange = sanitizeTextInput(payload.ageRange);
  const goal = sanitizeTextInput(payload.goal);
  const cleanNotes = payload.notes ? sanitizeTextInput(payload.notes) : '';

  if (locale === 'id') {
    const lines = [
      'Halo tim MY FAVORITE, saya ingin menjadwalkan konsultasi wellness personal.',
      `Nama: ${name}`,
      `Rentang Usia: ${ageRange}`,
      `Fokus Tujuan: ${goal}`,
    ];
    if (cleanNotes) {
      lines.push(`Catatan: ${cleanNotes}`);
    }
    return lines.join('\n');
  }

  const lines = [
    'Hello MY FAVORITE team, I would like to book a personal wellness consultation.',
    `Name: ${name}`,
    `Age Range: ${ageRange}`,
    `Primary Goal: ${goal}`,
  ];
  if (cleanNotes) {
    lines.push(`Notes: ${cleanNotes}`);
  }
  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const digits = sanitizePhoneDigits(phoneDigits);
  const safeMessage = message.replace(LONE_SURROGATE_RE, '');
  const encoded = encodeURIComponent(safeMessage);
  return `https://wa.me/${digits}?text=${encoded}`;
}

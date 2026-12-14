import type { Locale } from '../data/navigation';

export interface ConsultationPayload {
  name: string;
  ageRange: string;
  goal: string;
  notes?: string;
}

export function sanitizePhoneDigits(rawPhone: string): string {
  return rawPhone.replace(/\D/g, '');
}

export function buildConsultationMessage(locale: Locale, payload: ConsultationPayload): string {
  const name = payload.name.trim();
  const ageRange = payload.ageRange.trim();
  const goal = payload.goal.trim();
  const cleanNotes = payload.notes?.trim() ?? '';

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
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

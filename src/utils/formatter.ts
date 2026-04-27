import { Locale } from '../types';
import { Destination, Program } from '../types';

/**
 * Format a destination card caption for Telegram photo message
 */
export function formatDestinationCard(
  dest: Destination,
  locale: Locale
): string {
  const lines = [
    `${dest.emoji} *${dest.name[locale]}*, ${dest.country[locale]}`,
    `🏛 ${dest.university}`,
    '',
    `✦ _${dest.highlights[locale].join(' · ')}_`,
  ];
  return lines.join('\n');
}

/**
 * Format a program detail card
 */
export function formatProgramCard(
  prog: Program,
  locale: Locale,
  labels: { dates: string; duration: string; level: string; included: string }
): string {
  const lines = [
    `📚 *${prog.title[locale]}*`,
    '',
    `${labels.dates}: ${prog.dates}`,
    `${labels.duration}: ${prog.duration[locale]}`,
    `${labels.level}: ${prog.level[locale]}`,
    '',
    `${labels.included}:`,
    ...prog.included[locale].map((item) => `  ✓ ${item}`),
  ];
  return lines.join('\n');
}

/**
 * Escape Markdown special characters
 */
export function escapeMarkdown(text: string): string {
  return text.replace(/([_*[\]()~`>#+\-=|{}.!])/g, '\\$1');
}

/**
 * Create a subtle divider line
 */
export function divider(): string {
  return '\n─────────────────────\n';
}

/**
 * Format application summary
 */
export function formatApplicationSummary(
  data: {
    name?: string;
    phone?: string;
    destination?: string;
    dates?: string;
  },
  labels: {
    summary: string;
    summaryName: string;
    summaryPhone: string;
    summaryDest: string;
    summaryDates: string;
  }
): string {
  const lines = [
    labels.summary,
    '',
    `${labels.summaryName}: *${data.name || '—'}*`,
    `${labels.summaryPhone}: *${data.phone || '—'}*`,
    `${labels.summaryDest}: *${data.destination || '—'}*`,
    `${labels.summaryDates}: *${data.dates || '—'}*`,
  ];
  return lines.join('\n');
}

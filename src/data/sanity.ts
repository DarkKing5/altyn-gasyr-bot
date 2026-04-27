import { createClient } from '@sanity/client';

/**
 * Sanity клиент для бота — только чтение.
 * Фетчит актуальные курсы и настройки.
 * Кешируется на 5 минут → не спамит Sanity API.
 */

const client = createClient({
  projectId: 'qn07z58e',
  dataset: 'production',
  apiVersion: '2024-04-05',
  useCdn: true,
});

// ── Типы ──
interface SanityActiveCourse {
  titleKz: string;
  titleRu: string;
  city: string;
  country: string;
  university: string;
  dates: string;
  price?: string;
  descriptionKz?: string;
  descriptionRu?: string;
}

interface SanitySiteSettings {
  contactPhone?: string;
  whatsappNumber?: string;
  instagramUrl?: string;
  telegramBotUrl?: string;
}

// ── Кеш ──
let cachedCourses: SanityActiveCourse[] | null = null;
let cachedSettings: SanitySiteSettings | null = null;
let cacheTime = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 минут

function isCacheValid(): boolean {
  return Date.now() - cacheTime < CACHE_TTL;
}

/** Получить активные курсы (с кешем) */
export async function getActiveCourses(): Promise<SanityActiveCourse[]> {
  if (cachedCourses && isCacheValid()) return cachedCourses;

  try {
    const courses = await client.fetch<SanityActiveCourse[]>(
      `*[_type == "activeCourse" && isActive == true] | order(_createdAt desc) {
        titleKz, titleRu, city, country, university, dates, price, descriptionKz, descriptionRu
      }`
    );
    cachedCourses = courses;
    cacheTime = Date.now();
    return courses;
  } catch (err) {
    console.error('[Sanity] Fetch error:', err);
    return cachedCourses || [];
  }
}

/** Получить настройки сайта (с кешем) */
export async function getSiteSettings(): Promise<SanitySiteSettings> {
  if (cachedSettings && isCacheValid()) return cachedSettings;

  try {
    const settings = await client.fetch<SanitySiteSettings>(
      `*[_type == "siteSettings"][0] { contactPhone, whatsappNumber, instagramUrl, telegramBotUrl }`
    );
    cachedSettings = settings;
    return settings || {};
  } catch {
    return cachedSettings || {};
  }
}

/** Форматировать курс для Telegram */
export function formatCourseCard(course: SanityActiveCourse, locale: 'ru' | 'kz'): string {
  const title = locale === 'kz' ? course.titleKz : course.titleRu;
  const desc = locale === 'kz' ? (course.descriptionKz || '') : (course.descriptionRu || '');
  const cityCountry = `${course.city}, ${course.country}`;

  const lines = [
    `🎓 *${title}*`,
    '',
    `📍 ${cityCountry}`,
    `🏛 ${course.university}`,
    `📅 ${course.dates}`,
  ];

  if (course.price) lines.push(`💰 ${course.price}`);
  if (desc) lines.push('', desc.slice(0, 200) + (desc.length > 200 ? '...' : ''));

  return lines.join('\n');
}

import { Context } from 'telegraf';

/* ─── Locales ─── */
export type Locale = 'ru' | 'kz' | 'en';

/* ─── User Session ─── */
export interface UserSession {
  locale: Locale;
  step: WizardStep;
  application: Partial<Application>;
  lastMenuMessageId?: number;
  lastBotMessageIds: number[];
}

/* ─── Application Wizard Steps ─── */
export type WizardStep =
  | 'idle'
  | 'awaiting_name'
  | 'awaiting_phone'
  | 'awaiting_destination'
  | 'awaiting_dates'
  | 'awaiting_confirm';

/* ─── Application Data ─── */
export interface Application {
  fullName: string;
  phone: string;
  destination: string;
  dates: string;
  telegramId: number;
  telegramUsername: string;
  submittedAt: Date;
}

/* ─── Destination ─── */
export interface Destination {
  slug: string;
  emoji: string;
  name: Record<Locale, string>;
  country: Record<Locale, string>;
  university: string;
  image: string;
  programs: Program[];
  highlights: Record<Locale, string[]>;
}

/* ─── Program ─── */
export interface Program {
  id: string;
  title: Record<Locale, string>;
  dates: string;
  duration: Record<Locale, string>;
  level: Record<Locale, string>;
  included: Record<Locale, string[]>;
}

/* ─── FAQ Item ─── */
export interface FAQItem {
  id: string;
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

/* ─── Extended Context ─── */
export interface BotContext extends Context {
  session: UserSession;
}

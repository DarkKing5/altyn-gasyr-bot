import { Context } from 'telegraf';
import { getSession, setLocale } from '../middleware/session';
import { dictionaries } from '../data/i18n';
import { languageKeyboard, mainMenuKeyboard } from '../keyboards/inline';
import { typeAndWait, sleep } from '../utils/animations';
import { Locale } from '../types';
import { config } from '../config';

/**
 * Show language selection
 */
export async function handleLanguage(ctx: Context): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  try {
    await ctx.editMessageText(
      t.language.title,
      { parse_mode: 'Markdown', ...languageKeyboard() }
    );
  } catch {
    await typeAndWait(ctx, config.timing.shortPause);
    await ctx.replyWithMarkdown(t.language.title, languageKeyboard());
  }
}

/**
 * Handle language selection
 */
export async function handleLanguageSelect(ctx: Context, locale: Locale): Promise<void> {
  const userId = ctx.from!.id;

  // Set new locale
  setLocale(userId, locale);
  const t = dictionaries[locale];

  // Answer callback
  if ('answerCbQuery' in ctx) {
    await (ctx as any).answerCbQuery(t.language.changed.replace(/\*/g, ''));
  }

  // Show confirmation + main menu in new language
  try {
    await ctx.editMessageText(
      [
        t.language.changed,
        '',
        '▸ ' + getMenuPrompt(locale),
      ].join('\n'),
      { parse_mode: 'Markdown', ...mainMenuKeyboard(locale) }
    );
  } catch {
    await ctx.replyWithMarkdown(
      [
        t.language.changed,
        '',
        '▸ ' + getMenuPrompt(locale),
      ].join('\n'),
      mainMenuKeyboard(locale)
    );
  }
}

function getMenuPrompt(locale: string): string {
  const prompts: Record<string, string> = {
    ru: 'Чем могу помочь?',
    kz: 'Қалай көмектесе аламын?',
    en: 'How can I help you?',
  };
  return prompts[locale] || prompts.ru;
}

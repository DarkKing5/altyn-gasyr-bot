import { Context } from 'telegraf';
import { getSession } from '../middleware/session';
import { dictionaries } from '../data/i18n';
import { contactsKeyboard } from '../keyboards/inline';
import { typeAndWait } from '../utils/animations';
import { config } from '../config';

/**
 * Show contacts
 */
export async function handleContacts(ctx: Context): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  try {
    await ctx.editMessageText(
      [
        t.contacts.title,
        '',
        `_${t.contacts.subtitle}_`,
      ].join('\n'),
      { parse_mode: 'Markdown', ...contactsKeyboard(session.locale) }
    );
  } catch {
    await typeAndWait(ctx, config.timing.shortPause);
    await ctx.replyWithMarkdown(
      [
        t.contacts.title,
        '',
        `_${t.contacts.subtitle}_`,
      ].join('\n'),
      contactsKeyboard(session.locale)
    );
  }
}

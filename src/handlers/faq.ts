import { Context } from 'telegraf';
import { getSession } from '../middleware/session';
import { dictionaries } from '../data/i18n';
import { faqItems } from '../data/faq';
import { faqListKeyboard, faqAnswerKeyboard } from '../keyboards/inline';
import { typeAndWait } from '../utils/animations';
import { config } from '../config';

/**
 * Show FAQ list
 */
export async function handleFAQ(ctx: Context): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  try {
    await ctx.editMessageText(
      [
        t.faq.title,
        '',
        '_Нажмите на вопрос, чтобы увидеть ответ:_',
      ].join('\n'),
      { parse_mode: 'Markdown', ...faqListKeyboard(session.locale) }
    );
  } catch {
    await typeAndWait(ctx, config.timing.shortPause);
    await ctx.replyWithMarkdown(
      [
        t.faq.title,
        '',
        '_Нажмите на вопрос, чтобы увидеть ответ:_',
      ].join('\n'),
      faqListKeyboard(session.locale)
    );
  }
}

/**
 * Show FAQ answer
 */
export async function handleFAQAnswer(ctx: Context, faqId: string): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);

  const item = faqItems.find((f) => f.id === faqId);
  if (!item) return;

  // Answer callback
  if ('answerCbQuery' in ctx) {
    await (ctx as any).answerCbQuery();
  }

  try {
    await ctx.editMessageText(
      [
        `*${item.question[session.locale]}*`,
        '',
        item.answer[session.locale],
      ].join('\n'),
      { parse_mode: 'Markdown', ...faqAnswerKeyboard(session.locale) }
    );
  } catch {
    await typeAndWait(ctx, config.timing.shortPause);
    await ctx.replyWithMarkdown(
      [
        `*${item.question[session.locale]}*`,
        '',
        item.answer[session.locale],
      ].join('\n'),
      faqAnswerKeyboard(session.locale)
    );
  }
}

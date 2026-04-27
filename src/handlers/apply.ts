import { Context, Markup } from 'telegraf';
import { getSession, updateSession, resetWizard } from '../middleware/session';
import { dictionaries } from '../data/i18n';
import { destinations } from '../data/destinations';
import {
  applyDestinationKeyboard,
  applyConfirmKeyboard,
  shareContactKeyboard,
  afterSuccessKeyboard,
  mainMenuKeyboard,
} from '../keyboards/inline';
import {
  typeAndWait,
  sleep,
  buildProgressBar,
  sendWithLoader,
} from '../utils/animations';
import { formatApplicationSummary } from '../utils/formatter';
import { config } from '../config';

/**
 * Start the application wizard
 */
export async function handleApplyStart(
  ctx: Context,
  preSelectedDest?: string
): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  // Reset any previous wizard state
  resetWizard(userId);

  // If destination was pre-selected, skip step 3
  if (preSelectedDest) {
    const dest = destinations.find((d) => d.slug === preSelectedDest);
    if (dest) {
      updateSession(userId, {
        application: { destination: dest.name[session.locale] },
      });
    }
  }

  // Answer callback
  if ('answerCbQuery' in ctx) {
    await (ctx as any).answerCbQuery();
  }

  // Step 1: Ask for name
  updateSession(userId, { step: 'awaiting_name' });

  await typeAndWait(ctx, config.timing.mediumPause);

  const progressBar = buildProgressBar(1, 4);

  await ctx.replyWithMarkdown(
    [
      t.apply.title,
      '',
      progressBar,
      '',
      t.apply.step1,
      '',
      `_${t.apply.namePlaceholder}_`,
    ].join('\n'),
    Markup.inlineKeyboard([
      [Markup.button.callback(t.apply.cancel, 'apply:cancel')],
    ])
  );
}

/**
 * Handle text input during wizard
 */
export async function handleWizardInput(ctx: Context): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];
  const text = ('text' in ctx.message! ? ctx.message.text : '') || '';

  switch (session.step) {
    case 'awaiting_name':
      await handleNameInput(ctx, userId, text, t);
      break;
    case 'awaiting_phone':
      await handlePhoneInput(ctx, userId, text, t);
      break;
    case 'awaiting_dates':
      await handleDatesInput(ctx, userId, text, t);
      break;
    default:
      break;
  }
}

/**
 * Handle contact shared via reply keyboard
 */
export async function handleContact(ctx: Context): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  if (session.step !== 'awaiting_phone') return;

  const contact = (ctx.message as any).contact;
  if (contact) {
    const phone = contact.phone_number;
    await handlePhoneInput(ctx, userId, phone, t);
  }
}

/* ─── Step Handlers ─── */

async function handleNameInput(
  ctx: Context,
  userId: number,
  name: string,
  t: any
): Promise<void> {
  if (name.length < 2) {
    await ctx.replyWithMarkdown(t.errors.invalidInput);
    return;
  }

  const session = updateSession(userId, {
    step: 'awaiting_phone',
    application: { ...getSession(userId).application, fullName: name },
  });

  await typeAndWait(ctx, config.timing.mediumPause);

  const progressBar = buildProgressBar(2, 4);

  await ctx.replyWithMarkdown(
    [
      progressBar,
      '',
      `✅ *${name}*`,
      '',
      t.apply.step2,
      '',
      `_${t.apply.phonePlaceholder}_`,
    ].join('\n'),
    shareContactKeyboard(session.locale)
  );
}

async function handlePhoneInput(
  ctx: Context,
  userId: number,
  phone: string,
  t: any
): Promise<void> {
  const session = getSession(userId);

  updateSession(userId, {
    application: { ...session.application, phone },
  });

  // Remove reply keyboard
  await ctx.reply('✓', Markup.removeKeyboard());
  // Delete the checkmark immediately
  try {
    const lastMsg = ctx.message;
    if (lastMsg) {
      await ctx.telegram.deleteMessage(ctx.chat!.id, lastMsg.message_id + 1);
    }
  } catch { /* ignore */ }

  // Check if destination was pre-selected
  if (session.application.destination) {
    // Skip destination step, go to dates
    updateSession(userId, { step: 'awaiting_dates' });

    await typeAndWait(ctx, config.timing.mediumPause);
    const progressBar = buildProgressBar(4, 4);

    await ctx.replyWithMarkdown(
      [
        progressBar,
        '',
        `✅ ${session.application.destination}`,
        '',
        t.apply.step4,
        '',
        `_${t.apply.datePlaceholder}_`,
      ].join('\n'),
      Markup.inlineKeyboard([
        [Markup.button.callback(t.apply.cancel, 'apply:cancel')],
      ])
    );
  } else {
    // Ask for destination
    updateSession(userId, { step: 'awaiting_destination' });

    await typeAndWait(ctx, config.timing.mediumPause);
    const progressBar = buildProgressBar(3, 4);

    await ctx.replyWithMarkdown(
      [
        progressBar,
        '',
        t.apply.step3,
      ].join('\n'),
      applyDestinationKeyboard(session.locale)
    );
  }
}

/**
 * Handle destination selection in wizard
 */
export async function handleApplyDestination(
  ctx: Context,
  slug: string
): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  const dest = destinations.find((d) => d.slug === slug);
  if (!dest) return;

  updateSession(userId, {
    step: 'awaiting_dates',
    application: { ...session.application, destination: dest.name[session.locale] },
  });

  // Answer callback
  if ('answerCbQuery' in ctx) {
    await (ctx as any).answerCbQuery(`✅ ${dest.name[session.locale]}`);
  }

  await typeAndWait(ctx, config.timing.mediumPause);
  const progressBar = buildProgressBar(4, 4);

  try {
    await ctx.editMessageText(
      [
        progressBar,
        '',
        `✅ ${dest.emoji} ${dest.name[session.locale]}`,
        '',
        t.apply.step4,
        '',
        `_${t.apply.datePlaceholder}_`,
      ].join('\n'),
      {
        parse_mode: 'Markdown',
        ...Markup.inlineKeyboard([
          [Markup.button.callback(t.apply.cancel, 'apply:cancel')],
        ]),
      }
    );
  } catch {
    await ctx.replyWithMarkdown(
      [
        progressBar,
        '',
        `✅ ${dest.emoji} ${dest.name[session.locale]}`,
        '',
        t.apply.step4,
        '',
        `_${t.apply.datePlaceholder}_`,
      ].join('\n'),
      Markup.inlineKeyboard([
        [Markup.button.callback(t.apply.cancel, 'apply:cancel')],
      ])
    );
  }
}

async function handleDatesInput(
  ctx: Context,
  userId: number,
  dates: string,
  t: any
): Promise<void> {
  const session = getSession(userId);

  updateSession(userId, {
    step: 'awaiting_confirm',
    application: { ...session.application, dates },
  });

  const updatedSession = getSession(userId);

  // Show confirmation summary with loader animation
  const summary = formatApplicationSummary(
    {
      name: updatedSession.application.fullName,
      phone: updatedSession.application.phone,
      destination: updatedSession.application.destination,
      dates: updatedSession.application.dates,
    },
    {
      summary: t.apply.summary,
      summaryName: t.apply.summaryName,
      summaryPhone: t.apply.summaryPhone,
      summaryDest: t.apply.summaryDest,
      summaryDates: t.apply.summaryDates,
    }
  );

  await sendWithLoader(ctx, summary, applyConfirmKeyboard(updatedSession.locale));
}

/**
 * Handle application confirmation
 */
export async function handleApplyConfirm(ctx: Context): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  const app = session.application;

  // Answer with success animation
  if ('answerCbQuery' in ctx) {
    await (ctx as any).answerCbQuery('✅');
  }

  // Send success message
  try {
    await ctx.editMessageText(
      [
        t.apply.success,
        '',
        t.apply.successSub,
      ].join('\n'),
      { parse_mode: 'Markdown', ...afterSuccessKeyboard(session.locale) }
    );
  } catch {
    await ctx.replyWithMarkdown(
      [
        t.apply.success,
        '',
        t.apply.successSub,
      ].join('\n'),
      afterSuccessKeyboard(session.locale)
    );
  }

  // Notify admin
  if (config.adminChatId) {
    try {
      const adminMsg = [
        '🔔 *Новая заявка!*',
        '',
        `👤 *Имя:* ${app.fullName || '—'}`,
        `📱 *Телефон:* ${app.phone || '—'}`,
        `🌍 *Направление:* ${app.destination || '—'}`,
        `📅 *Даты:* ${app.dates || '—'}`,
        '',
        `🆔 Telegram: @${ctx.from?.username || 'нет'} (ID: ${userId})`,
        `📅 ${new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Almaty' })}`,
      ].join('\n');

      await ctx.telegram.sendMessage(config.adminChatId, adminMsg, {
        parse_mode: 'Markdown',
      });
    } catch (err) {
      console.error('Failed to notify admin:', err);
    }
  }

  // Reset wizard
  resetWizard(userId);
}

/**
 * Handle application cancellation
 */
export async function handleApplyCancel(ctx: Context): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  resetWizard(userId);

  if ('answerCbQuery' in ctx) {
    await (ctx as any).answerCbQuery('❌');
  }

  try {
    await ctx.editMessageText(
      t.apply.cancelled + '\n\n▸ ' + getMenuPrompt(session.locale),
      { parse_mode: 'Markdown', ...mainMenuKeyboard(session.locale) }
    );
  } catch {
    await ctx.replyWithMarkdown(
      t.apply.cancelled,
      mainMenuKeyboard(session.locale)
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

import { Context } from 'telegraf';
import { getSession } from '../middleware/session';
import { dictionaries } from '../data/i18n';
import { mainMenuKeyboard } from '../keyboards/inline';
import { sendAnimated, typeAndWait, sleep, sendProgressiveMessage } from '../utils/animations';
import { config } from '../config';

/**
 * Handle /start command — Premium welcome flow
 */
export async function handleStart(ctx: Context): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  // Step 1: Send branded welcome sticker / animation
  await typeAndWait(ctx, 300);

  // Step 2: Send the animated welcome with progressive reveal
  const welcomeLines = [
    '╔══════════════════════════╗',
    `        ✦  *A L T Y N   G A S Y R*  ✦`,
    '╚══════════════════════════╝',
  ];

  await sendProgressiveMessage(ctx, welcomeLines);
  await sleep(config.timing.mediumPause);

  // Step 3: Main greeting with photo banner
  await ctx.sendChatAction('upload_photo');
  await sleep(config.timing.mediumPause);

  await ctx.replyWithPhoto(
    { url: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200&q=85' },
    {
      caption: [
        t.welcome.greeting,
        '',
        `_${t.welcome.subtitle}_`,
        '',
        t.welcome.tagline,
      ].join('\n'),
      parse_mode: 'Markdown',
    }
  );

  await sleep(config.timing.mediumPause);

  // Step 4: Main menu with subtle animation
  await typeAndWait(ctx, config.timing.shortPause);
  await ctx.replyWithMarkdown(
    '▸ ' + getMenuPrompt(session.locale),
    mainMenuKeyboard(session.locale)
  );
}

/**
 * Show main menu (used for "back to menu" actions)
 */
export async function showMainMenu(ctx: Context): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);

  // Try to edit existing message first, fall back to new message
  try {
    await ctx.editMessageText(
      '▸ ' + getMenuPrompt(session.locale),
      { parse_mode: 'Markdown', ...mainMenuKeyboard(session.locale) }
    );
  } catch {
    await sendAnimated(
      ctx,
      '▸ ' + getMenuPrompt(session.locale),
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

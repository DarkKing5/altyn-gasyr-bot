import { Context } from 'telegraf';
import { getSession } from '../middleware/session';
import { dictionaries } from '../data/i18n';
import { destinations as destinationData } from '../data/destinations';
import { destinationsKeyboard, destinationDetailKeyboard } from '../keyboards/inline';
import { sendPhotoAnimated, typeAndWait, sleep } from '../utils/animations';
import { formatDestinationCard } from '../utils/formatter';
import { config } from '../config';

/**
 * Show destinations grid
 */
export async function handleDestinations(ctx: Context): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  try {
    await ctx.editMessageText(
      [
        t.destinations.title,
        '',
        `_${t.destinations.chooseCity}_`,
      ].join('\n'),
      { parse_mode: 'Markdown', ...destinationsKeyboard(session.locale) }
    );
  } catch {
    await typeAndWait(ctx, config.timing.shortPause);
    await ctx.replyWithMarkdown(
      [
        t.destinations.title,
        '',
        `_${t.destinations.chooseCity}_`,
      ].join('\n'),
      destinationsKeyboard(session.locale)
    );
  }
}

/**
 * Show single destination detail with photo card
 */
export async function handleDestinationDetail(ctx: Context, slug: string): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  const dest = destinationData.find((d) => d.slug === slug);
  if (!dest) return;

  // Answer callback to prevent loading spinner
  if ('answerCbQuery' in ctx) {
    await (ctx as any).answerCbQuery();
  }

  // Send photo card with destination details
  await ctx.sendChatAction('upload_photo');
  await sleep(config.timing.mediumPause);

  const caption = formatDestinationCard(dest, session.locale);

  await ctx.replyWithPhoto(
    { url: dest.image },
    {
      caption,
      parse_mode: 'Markdown',
      ...destinationDetailKeyboard(slug, session.locale),
    }
  );
}

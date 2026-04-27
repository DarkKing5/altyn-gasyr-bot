import { Context } from 'telegraf';
import { getSession } from '../middleware/session';
import { dictionaries } from '../data/i18n';
import { destinations } from '../data/destinations';
import { programDetailKeyboard } from '../keyboards/inline';
import { formatProgramCard } from '../utils/formatter';
import { typeAndWait, sleep } from '../utils/animations';
import { config } from '../config';

/**
 * Show program details
 */
export async function handleProgramDetail(ctx: Context, programId: string): Promise<void> {
  const userId = ctx.from!.id;
  const session = getSession(userId);
  const t = dictionaries[session.locale];

  // Find the program
  let program = null;
  let parentDest = null;
  for (const dest of destinations) {
    const found = dest.programs.find((p) => p.id === programId);
    if (found) {
      program = found;
      parentDest = dest;
      break;
    }
  }

  if (!program || !parentDest) return;

  // Answer callback
  if ('answerCbQuery' in ctx) {
    await (ctx as any).answerCbQuery();
  }

  await typeAndWait(ctx, config.timing.mediumPause);

  const card = formatProgramCard(program, session.locale, {
    dates: t.programs.dates,
    duration: t.programs.duration,
    level: t.programs.level,
    included: t.programs.included,
  });

  const header = `${parentDest.emoji} *${parentDest.name[session.locale]}* — ${parentDest.university}`;
  const fullText = `${header}\n\n${card}`;

  await ctx.replyWithMarkdown(fullText, programDetailKeyboard(programId, session.locale));
}

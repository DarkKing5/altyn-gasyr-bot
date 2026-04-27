import { Context } from 'telegraf';
import { config } from '../config';

/**
 * Simulate natural typing with a delay before sending
 */
export async function typeAndWait(ctx: Context, duration?: number): Promise<void> {
  await ctx.sendChatAction('typing');
  await sleep(duration || config.timing.typingDelay);
}

/**
 * Sleep for a given duration
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Send a message with typing animation
 */
export async function sendAnimated(
  ctx: Context,
  text: string,
  extra?: object
): Promise<number> {
  await typeAndWait(ctx, config.timing.mediumPause);
  const msg = await ctx.replyWithMarkdown(text, extra);
  return msg.message_id;
}

/**
 * Send a photo with typing + upload_photo animation
 */
export async function sendPhotoAnimated(
  ctx: Context,
  url: string,
  caption: string,
  extra?: object
): Promise<number> {
  await ctx.sendChatAction('upload_photo');
  await sleep(config.timing.longPause);
  const msg = await ctx.replyWithPhoto(
    { url },
    { caption, parse_mode: 'Markdown', ...extra }
  );
  return msg.message_id;
}

/**
 * Progressive text builder — edits message to add content line by line
 * Creates a "building" animation effect
 */
export async function sendProgressiveMessage(
  ctx: Context,
  lines: string[],
  finalExtra?: object
): Promise<number> {
  await typeAndWait(ctx, config.timing.shortPause);

  // Send first line
  const msg = await ctx.replyWithMarkdown(lines[0]);
  const messageId = msg.message_id;

  // Progressively add lines
  let currentText = lines[0];
  for (let i = 1; i < lines.length; i++) {
    await sleep(config.timing.progressStep);
    currentText += '\n' + lines[i];
    try {
      await ctx.telegram.editMessageText(
        ctx.chat!.id,
        messageId,
        undefined,
        currentText,
        { parse_mode: 'Markdown', ...finalExtra }
      );
    } catch {
      // Ignore edit errors (content unchanged)
    }
  }

  return messageId;
}

/**
 * Build a visual progress bar
 */
export function buildProgressBar(step: number, total: number): string {
  const filled = '▓';
  const empty = '░';
  const bar = filled.repeat(step) + empty.repeat(total - step);
  return `\`[${bar}]\` ${step}/${total}`;
}

/**
 * Send a loading animation then replace with final message
 */
export async function sendWithLoader(
  ctx: Context,
  finalText: string,
  extra?: object
): Promise<number> {
  await typeAndWait(ctx, config.timing.shortPause);

  const frames = ['⏳', '⏳.', '⏳..', '⏳...'];
  const msg = await ctx.reply(frames[0]);
  const messageId = msg.message_id;

  for (let i = 1; i < frames.length; i++) {
    await sleep(250);
    try {
      await ctx.telegram.editMessageText(
        ctx.chat!.id,
        messageId,
        undefined,
        frames[i]
      );
    } catch {
      // ignore
    }
  }

  await sleep(300);
  try {
    await ctx.telegram.editMessageText(
      ctx.chat!.id,
      messageId,
      undefined,
      finalText,
      { parse_mode: 'Markdown', ...extra }
    );
  } catch {
    // ignore
  }

  return messageId;
}

/**
 * Staggered delete — cleans up old messages smoothly
 */
export async function cleanupMessages(
  ctx: Context,
  messageIds: number[]
): Promise<void> {
  for (const id of messageIds) {
    try {
      await ctx.telegram.deleteMessage(ctx.chat!.id, id);
      await sleep(100);
    } catch {
      // Message might already be deleted
    }
  }
}

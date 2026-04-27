import TelegramBot from 'node-telegram-bot-api';
import { config } from './config';
import { getSession, updateSession, resetWizard, setLocale } from './middleware/session';
import { dictionaries } from './data/i18n';
import { destinations } from './data/destinations';
import { faqItems } from './data/faq';
import { getActiveCourses, formatCourseCard } from './data/sanity';
import { formatDestinationCard, formatProgramCard, formatApplicationSummary } from './utils/formatter';
import { Locale } from './types';

/* ═══════════════════════════════════════════════ */
/*  ALTYN GASYR TELEGRAM BOT v2                    */
/*  Premium Concierge Assistant                    */
/* ═══════════════════════════════════════════════ */

/* ─── Helpers ─── */
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function typeAndSend(bot: TelegramBot, chatId: number, text: string, options?: TelegramBot.SendMessageOptions): Promise<TelegramBot.Message> {
  await bot.sendChatAction(chatId, 'typing');
  await sleep(config.timing.typingDelay);
  return bot.sendMessage(chatId, text, { parse_mode: 'Markdown', ...options });
}

function buildProgressBar(step: number, total: number): string {
  return `\`[${'▓'.repeat(step)}${'░'.repeat(total - step)}]\` ${step}/${total}`;
}

function menuPrompt(locale: string): string {
  const p: Record<string, string> = { ru: 'Чем могу помочь?', kz: 'Қалай көмектесе аламын?', en: 'How can I help you?' };
  return p[locale] || p.ru;
}

/** Build WhatsApp URL with pre-filled message */
function whatsappUrl(locale: Locale): string {
  const msg = config.whatsappMessages[locale];
  return `https://wa.me/${config.brand.phoneClean}?text=${encodeURIComponent(msg)}`;
}

/** Build WhatsApp URL to forward application to curator */
function whatsappForwardUrl(app: any): string {
  const text = `🔔 Новая заявка из Telegram-бота Altyn Gasyr!\n\n👤 Имя: ${app.fullName || '—'}\n📱 Телефон: ${app.phone || '—'}\n🌍 Направление: ${app.destination || '—'}\n📅 Даты: ${app.dates || '—'}`;
  return `https://wa.me/${config.brand.phoneClean}?text=${encodeURIComponent(text)}`;
}

/* ─── Keyboard Builders ─── */
function mainMenuKB(locale: Locale): TelegramBot.InlineKeyboardMarkup {
  const t = dictionaries[locale].menu;
  const labels: Record<Locale, string> = {
    ru: '📚 Актуальные курсы',
    kz: '📚 Жаңа курстар',
    en: '📚 Active courses',
  };
  return {
    inline_keyboard: [
      [{ text: labels[locale], callback_data: 'menu:sanity_courses' }],
      [{ text: t.destinations, callback_data: 'menu:destinations' }],
      [{ text: t.apply, callback_data: 'menu:apply' }],
      [{ text: t.faq, callback_data: 'menu:faq' }, { text: t.contacts, callback_data: 'menu:contacts' }],
      [{ text: t.language, callback_data: 'menu:language' }],
      [{ text: t.website, url: config.websiteUrl }],
    ],
  };
}

function destGridKB(locale: Locale): TelegramBot.InlineKeyboardMarkup {
  const t = dictionaries[locale].menu;
  const rows: TelegramBot.InlineKeyboardButton[][] = [];
  for (let i = 0; i < destinations.length; i += 2) {
    const row: TelegramBot.InlineKeyboardButton[] = [
      { text: `${destinations[i].emoji} ${destinations[i].name[locale]}`, callback_data: `dest:${destinations[i].slug}` },
    ];
    if (i + 1 < destinations.length) {
      row.push({ text: `${destinations[i + 1].emoji} ${destinations[i + 1].name[locale]}`, callback_data: `dest:${destinations[i + 1].slug}` });
    }
    rows.push(row);
  }
  rows.push([{ text: t.backToMenu, callback_data: 'menu:main' }]);
  return { inline_keyboard: rows };
}

function destDetailKB(slug: string, locale: Locale): TelegramBot.InlineKeyboardMarkup {
  const t = dictionaries[locale];
  const dest = destinations.find((d) => d.slug === slug)!;
  const rows: TelegramBot.InlineKeyboardButton[][] = [];
  dest.programs.forEach((p) => {
    rows.push([{ text: `📚 ${p.title[locale]}`, callback_data: `prog:${p.id}` }]);
  });
  rows.push([{ text: t.destinations.applyNow, callback_data: `apply:dest:${slug}` }]);
  rows.push([
    { text: t.menu.backToDestinations, callback_data: 'menu:destinations' },
    { text: t.menu.backToMenu, callback_data: 'menu:main' },
  ]);
  return { inline_keyboard: rows };
}

function progDetailKB(progId: string, locale: Locale): TelegramBot.InlineKeyboardMarkup {
  const t = dictionaries[locale];
  const dest = destinations.find((d) => d.programs.some((p) => p.id === progId));
  const rows: TelegramBot.InlineKeyboardButton[][] = [
    [{ text: t.destinations.applyNow, callback_data: `apply:prog:${progId}` }],
  ];
  if (dest) rows.push([{ text: `← ${dest.emoji} ${dest.name[locale]}`, callback_data: `dest:${dest.slug}` }]);
  rows.push([{ text: t.menu.backToMenu, callback_data: 'menu:main' }]);
  return { inline_keyboard: rows };
}

function faqListKB(locale: Locale): TelegramBot.InlineKeyboardMarkup {
  const t = dictionaries[locale].menu;
  const rows = faqItems.map((f) => [{ text: f.question[locale], callback_data: `faq:${f.id}` }]);
  rows.push([{ text: t.backToMenu, callback_data: 'menu:main' }]);
  return { inline_keyboard: rows };
}

function faqAnswerKB(locale: Locale): TelegramBot.InlineKeyboardMarkup {
  const t = dictionaries[locale];
  return {
    inline_keyboard: [
      [{ text: t.faq.backToList, callback_data: 'menu:faq' }],
      [{ text: t.menu.backToMenu, callback_data: 'menu:main' }],
    ],
  };
}

function contactsKB(locale: Locale): TelegramBot.InlineKeyboardMarkup {
  const t = dictionaries[locale];
  const labels: Record<Locale, { support: string; whatsappHint: string }> = {
    ru: { support: '🛠 Тех. поддержка', whatsappHint: '💬 WhatsApp (с автосообщением)' },
    kz: { support: '🛠 Тех. қолдау', whatsappHint: '💬 WhatsApp (авто хабарламамен)' },
    en: { support: '🛠 Tech Support', whatsappHint: '💬 WhatsApp (auto-message)' },
  };
  return {
    inline_keyboard: [
      [{ text: labels[locale].whatsappHint, url: whatsappUrl(locale) }],
      [{ text: t.contacts.instagram, url: config.brand.instagram }],
      [{ text: labels[locale].support, url: config.brand.telegramSupport }],
      [{ text: t.contacts.website, url: config.websiteUrl }],
      [{ text: t.menu.backToMenu, callback_data: 'menu:main' }],
    ],
  };
}

function langKB(): TelegramBot.InlineKeyboardMarkup {
  return {
    inline_keyboard: [
      [
        { text: '🇷🇺  Русский', callback_data: 'lang:ru' },
        { text: '🇰🇿  Қазақша', callback_data: 'lang:kz' },
        { text: '🇬🇧  English', callback_data: 'lang:en' },
      ],
    ],
  };
}

function applyDestKB(locale: Locale): TelegramBot.InlineKeyboardMarkup {
  const t = dictionaries[locale];
  const rows: TelegramBot.InlineKeyboardButton[][] = [];
  for (let i = 0; i < destinations.length; i += 2) {
    const row: TelegramBot.InlineKeyboardButton[] = [
      { text: `${destinations[i].emoji} ${destinations[i].name[locale]}`, callback_data: `apply:select:${destinations[i].slug}` },
    ];
    if (i + 1 < destinations.length) row.push({ text: `${destinations[i + 1].emoji} ${destinations[i + 1].name[locale]}`, callback_data: `apply:select:${destinations[i + 1].slug}` });
    rows.push(row);
  }
  rows.push([{ text: t.apply.cancel, callback_data: 'apply:cancel' }]);
  return { inline_keyboard: rows };
}

function applyConfirmKB(locale: Locale): TelegramBot.InlineKeyboardMarkup {
  const t = dictionaries[locale].apply;
  return {
    inline_keyboard: [[{ text: t.confirm, callback_data: 'apply:confirm' }, { text: t.cancel, callback_data: 'apply:cancel' }]],
  };
}

function afterSuccessKB(locale: Locale): TelegramBot.InlineKeyboardMarkup {
  const t = dictionaries[locale].menu;
  return {
    inline_keyboard: [
      [{ text: t.destinations, callback_data: 'menu:destinations' }],
      [{ text: t.backToMenu, callback_data: 'menu:main' }],
    ],
  };
}

/* ═══════════════════════════════════════════════ */
/*  MAIN BOT                                       */
/* ═══════════════════════════════════════════════ */

export function startBot() {
  const bot = new TelegramBot(config.botToken, { polling: true });

  /* ─── /start ─── */
  bot.onText(/\/start/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from!.id;
    const session = getSession(userId);
    const t = dictionaries[session.locale];
    resetWizard(userId);

    // Welcome banner
    await bot.sendChatAction(chatId, 'typing');
    await sleep(400);
    await bot.sendMessage(chatId,
      '╔══════════════════════════╗\n        ✦  *A L T Y N   G A S Y R*  ✦\n╚══════════════════════════╝',
      { parse_mode: 'Markdown' }
    );
    await sleep(600);

    // Photo banner with greeting
    await bot.sendChatAction(chatId, 'upload_photo');
    await sleep(400);
    try {
      await bot.sendPhoto(chatId, 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=1280&q=85&fit=crop', {
        caption: [t.welcome.greeting, '', `_${t.welcome.subtitle}_`, '', t.welcome.tagline].join('\n'),
        parse_mode: 'Markdown',
      });
    } catch (e) {
      // Fallback: text-only welcome if photo fails
      await bot.sendMessage(chatId,
        [t.welcome.greeting, '', `_${t.welcome.subtitle}_`, '', t.welcome.tagline].join('\n'),
        { parse_mode: 'Markdown' }
      );
    }
    await sleep(500);

    // Main menu
    await typeAndSend(bot, chatId, '▸ ' + menuPrompt(session.locale), { reply_markup: mainMenuKB(session.locale) });
  });

  bot.onText(/\/menu/, async (msg) => {
    const chatId = msg.chat.id;
    const session = getSession(msg.from!.id);
    resetWizard(msg.from!.id);
    await typeAndSend(bot, chatId, '▸ ' + menuPrompt(session.locale), { reply_markup: mainMenuKB(session.locale) });
  });

  /* ─── CALLBACK QUERIES ─── */
  bot.on('callback_query', async (query) => {
    const chatId = query.message!.chat.id;
    const msgId = query.message!.message_id;
    const userId = query.from.id;
    const data = query.data || '';
    const session = getSession(userId);
    const locale = session.locale;
    const t = dictionaries[locale];

    // Detect if the message is a photo (caption) or text
    const isPhoto = !!(query.message as any)?.photo;

    try {
      /* ── Main Menu ── */
      if (data === 'menu:main') {
        resetWizard(userId);
        if (isPhoto) {
          await bot.sendMessage(chatId, '▸ ' + menuPrompt(locale), { parse_mode: 'Markdown', reply_markup: mainMenuKB(locale) });
        } else {
          await bot.editMessageText('▸ ' + menuPrompt(locale), {
            chat_id: chatId, message_id: msgId, parse_mode: 'Markdown', reply_markup: mainMenuKB(locale),
          });
        }
        await bot.answerCallbackQuery(query.id);
      }

      /* ── Destinations List ── */
      else if (data === 'menu:destinations') {
        if (isPhoto) {
          await bot.sendMessage(chatId,
            [t.destinations.title, '', `_${t.destinations.chooseCity}_`].join('\n'),
            { parse_mode: 'Markdown', reply_markup: destGridKB(locale) }
          );
        } else {
          await bot.editMessageText(
            [t.destinations.title, '', `_${t.destinations.chooseCity}_`].join('\n'),
            { chat_id: chatId, message_id: msgId, parse_mode: 'Markdown', reply_markup: destGridKB(locale) }
          );
        }
        await bot.answerCallbackQuery(query.id);
      }

      /* ── Active Courses from Sanity ── */
      else if (data === 'menu:sanity_courses') {
        await bot.answerCallbackQuery(query.id);
        const sanityLocale = (locale === 'en' ? 'ru' : locale) as 'ru' | 'kz';
        const courses = await getActiveCourses();

        if (courses.length === 0) {
          const noCoursesMsg: Record<Locale, string> = {
            ru: 'На данный момент новых курсов нет.\nПодпишитесь на канал, чтобы узнать первыми!',
            kz: 'Қазіргі уақытта жаңа курстар жоқ.\nБірінші болып білу үшін каналға жазылыңыз!',
            en: 'No active courses at the moment.\nSubscribe to our channel to be the first to know!',
          };
          await typeAndSend(bot, chatId, noCoursesMsg[locale], {
            reply_markup: { inline_keyboard: [[{ text: t.menu.backToMenu, callback_data: 'menu:main' }]] },
          });
        } else {
          for (const course of courses.slice(0, 3)) {
            const card = formatCourseCard(course, sanityLocale);
            const applyLabel: Record<Locale, string> = {
              ru: '📲 Записаться', kz: '📲 Жазылу', en: '📲 Apply',
            };
            await typeAndSend(bot, chatId, card, {
              reply_markup: {
                inline_keyboard: [
                  [{ text: applyLabel[locale], url: `https://wa.me/${config.brand.phoneClean}?text=${encodeURIComponent(locale === 'kz' ? `Сәлеметсіз бе! \"${course.titleKz}\" курсына жазылғым келеді` : `Здравствуйте! Хочу записаться на курс \"${course.titleRu}\"`)}` }],
                ],
              },
            });
          }
          await typeAndSend(bot, chatId, '▸ ' + menuPrompt(locale), { reply_markup: mainMenuKB(locale) });
        }
      }

      /* ── Single Destination ── */
      else if (data.startsWith('dest:')) {
        const slug = data.split(':')[1];
        const dest = destinations.find((d) => d.slug === slug);
        if (!dest) return;
        await bot.answerCallbackQuery(query.id);

        const caption = formatDestinationCard(dest, locale);

        await bot.sendChatAction(chatId, 'upload_photo');
        await sleep(400);
        try {
          await bot.sendPhoto(chatId, dest.image, {
            caption,
            parse_mode: 'Markdown',
            reply_markup: destDetailKB(slug, locale),
          });
        } catch {
          // Fallback to text
          await bot.sendMessage(chatId, caption, {
            parse_mode: 'Markdown',
            reply_markup: destDetailKB(slug, locale),
          });
        }
      }

      /* ── Program Detail ── */
      else if (data.startsWith('prog:')) {
        const progId = data.split(':')[1];
        let program = null, parentDest = null;
        for (const d of destinations) {
          const found = d.programs.find((p) => p.id === progId);
          if (found) { program = found; parentDest = d; break; }
        }
        if (!program || !parentDest) return;
        await bot.answerCallbackQuery(query.id);

        const card = formatProgramCard(program, locale, {
          dates: t.programs.dates, duration: t.programs.duration, level: t.programs.level, included: t.programs.included,
        });
        await typeAndSend(bot, chatId,
          `${parentDest.emoji} *${parentDest.name[locale]}* — ${parentDest.university}\n\n${card}`,
          { reply_markup: progDetailKB(progId, locale) }
        );
      }

      /* ── FAQ List ── */
      else if (data === 'menu:faq') {
        const faqText = [t.faq.title, ''].join('\n');
        if (isPhoto) {
          await bot.sendMessage(chatId, faqText, { parse_mode: 'Markdown', reply_markup: faqListKB(locale) });
        } else {
          await bot.editMessageText(faqText, {
            chat_id: chatId, message_id: msgId, parse_mode: 'Markdown', reply_markup: faqListKB(locale),
          });
        }
        await bot.answerCallbackQuery(query.id);
      }

      /* ── FAQ Answer ── */
      else if (data.startsWith('faq:')) {
        const faqId = data.split(':')[1];
        const item = faqItems.find((f) => f.id === faqId);
        if (!item) return;
        await bot.editMessageText(
          [`*${item.question[locale]}*`, '', item.answer[locale]].join('\n'),
          { chat_id: chatId, message_id: msgId, parse_mode: 'Markdown', reply_markup: faqAnswerKB(locale) }
        );
        await bot.answerCallbackQuery(query.id);
      }

      /* ── Contacts ── */
      else if (data === 'menu:contacts') {
        const contactText = [t.contacts.title, '', `_${t.contacts.subtitle}_`].join('\n');
        if (isPhoto) {
          await bot.sendMessage(chatId, contactText, { parse_mode: 'Markdown', reply_markup: contactsKB(locale) });
        } else {
          await bot.editMessageText(contactText, {
            chat_id: chatId, message_id: msgId, parse_mode: 'Markdown', reply_markup: contactsKB(locale),
          });
        }
        await bot.answerCallbackQuery(query.id);
      }

      /* ── Language Chooser ── */
      else if (data === 'menu:language') {
        if (isPhoto) {
          await bot.sendMessage(chatId, t.language.title, { parse_mode: 'Markdown', reply_markup: langKB() });
        } else {
          await bot.editMessageText(t.language.title, {
            chat_id: chatId, message_id: msgId, parse_mode: 'Markdown', reply_markup: langKB(),
          });
        }
        await bot.answerCallbackQuery(query.id);
      }

      /* ── Language Select ── */
      else if (data.startsWith('lang:')) {
        const newLocale = data.split(':')[1] as Locale;
        setLocale(userId, newLocale);
        const nt = dictionaries[newLocale];
        await bot.editMessageText(
          [nt.language.changed, '', '▸ ' + menuPrompt(newLocale)].join('\n'),
          { chat_id: chatId, message_id: msgId, parse_mode: 'Markdown', reply_markup: mainMenuKB(newLocale) }
        );
        await bot.answerCallbackQuery(query.id, { text: nt.language.changed.replace(/\*/g, '') });
      }

      /* ── Apply Start ── */
      else if (data === 'menu:apply' || data.startsWith('apply:dest:') || data.startsWith('apply:prog:')) {
        resetWizard(userId);
        if (data.startsWith('apply:dest:')) {
          const slug = data.split(':')[2];
          const dest = destinations.find((d) => d.slug === slug);
          if (dest) updateSession(userId, { application: { destination: dest.name[locale] } });
        } else if (data.startsWith('apply:prog:')) {
          const progId = data.split(':')[2];
          const dest = destinations.find((d) => d.programs.some((p) => p.id === progId));
          if (dest) updateSession(userId, { application: { destination: dest.name[locale] } });
        }

        updateSession(userId, { step: 'awaiting_name' });
        await bot.answerCallbackQuery(query.id);
        await typeAndSend(bot, chatId,
          [t.apply.title, '', buildProgressBar(1, 4), '', t.apply.step1, '', `_${t.apply.namePlaceholder}_`].join('\n'),
          { reply_markup: { inline_keyboard: [[{ text: t.apply.cancel, callback_data: 'apply:cancel' }]] } }
        );
      }

      /* ── Apply: Select Destination ── */
      else if (data.startsWith('apply:select:')) {
        const slug = data.split(':')[2];
        const dest = destinations.find((d) => d.slug === slug);
        if (!dest) return;
        updateSession(userId, { step: 'awaiting_dates', application: { ...session.application, destination: dest.name[locale] } });
        await bot.editMessageText(
          [buildProgressBar(4, 4), '', `✅ ${dest.emoji} ${dest.name[locale]}`, '', t.apply.step4, '', `_${t.apply.datePlaceholder}_`].join('\n'),
          { chat_id: chatId, message_id: msgId, parse_mode: 'Markdown', reply_markup: { inline_keyboard: [[{ text: t.apply.cancel, callback_data: 'apply:cancel' }]] } }
        );
        await bot.answerCallbackQuery(query.id, { text: `✅ ${dest.name[locale]}` });
      }

      /* ── Apply: Confirm ── */
      else if (data === 'apply:confirm') {
        const app = session.application;
        await bot.editMessageText(
          [t.apply.success, '', t.apply.successSub].join('\n'),
          { chat_id: chatId, message_id: msgId, parse_mode: 'Markdown', reply_markup: afterSuccessKB(locale) }
        );
        await bot.answerCallbackQuery(query.id, { text: '✅' });

        // Admin notification with WhatsApp forward button
        if (config.adminChatId) {
          try {
            const adminMsg = [
              '🔔 *Новая заявка!*', '',
              `👤 *Имя:* ${app.fullName || '—'}`,
              `📱 *Телефон:* ${app.phone || '—'}`,
              `🌍 *Направление:* ${app.destination || '—'}`,
              `📅 *Даты:* ${app.dates || '—'}`,
              '', `🆔 Telegram: @${query.from.username || 'нет'} (ID: ${userId})`,
              `📅 ${new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Almaty' })}`,
            ].join('\n');

            await bot.sendMessage(config.adminChatId, adminMsg, {
              parse_mode: 'Markdown',
              reply_markup: {
                inline_keyboard: [
                  [{ text: '📲 Переслать в WhatsApp куратору', url: whatsappForwardUrl(app) }],
                  [{ text: `💬 Написать @${query.from.username || userId}`, url: `tg://user?id=${userId}` }],
                ],
              },
            });
          } catch (e) { console.error('Admin notify error:', e); }
        }
        resetWizard(userId);
      }

      /* ── Apply: Cancel ── */
      else if (data === 'apply:cancel') {
        resetWizard(userId);
        await bot.editMessageText(
          t.apply.cancelled + '\n\n▸ ' + menuPrompt(locale),
          { chat_id: chatId, message_id: msgId, parse_mode: 'Markdown', reply_markup: mainMenuKB(locale) }
        );
        await bot.answerCallbackQuery(query.id, { text: '❌' });
      }

    } catch (err: any) {
      console.error('Callback error:', err.message || err);
      try { await bot.answerCallbackQuery(query.id); } catch { /* */ }
    }
  });

  /* ─── TEXT INPUT (wizard) ─── */
  bot.on('message', async (msg) => {
    if (!msg.text || msg.text.startsWith('/')) return;
    const chatId = msg.chat.id;
    const userId = msg.from!.id;
    const session = getSession(userId);
    const locale = session.locale;
    const t = dictionaries[locale];
    const text = msg.text;

    if (session.step === 'awaiting_name') {
      if (text.length < 2) {
        await typeAndSend(bot, chatId, t.errors.invalidInput);
        return;
      }
      updateSession(userId, { step: 'awaiting_phone', application: { ...session.application, fullName: text } });
      await typeAndSend(bot, chatId,
        [buildProgressBar(2, 4), '', `✅ *${text}*`, '', t.apply.step2, '', `_${t.apply.phonePlaceholder}_`].join('\n'),
        {
          reply_markup: {
            keyboard: [[{ text: t.apply.shareContact, request_contact: true }]],
            one_time_keyboard: true, resize_keyboard: true,
          },
        }
      );
    }

    else if (session.step === 'awaiting_phone') {
      updateSession(userId, { application: { ...session.application, phone: text } });
      await bot.sendMessage(chatId, '✓', { reply_markup: { remove_keyboard: true } });

      if (session.application.destination) {
        updateSession(userId, { step: 'awaiting_dates' });
        await typeAndSend(bot, chatId,
          [buildProgressBar(4, 4), '', `✅ ${session.application.destination}`, '', t.apply.step4, '', `_${t.apply.datePlaceholder}_`].join('\n'),
          { reply_markup: { inline_keyboard: [[{ text: t.apply.cancel, callback_data: 'apply:cancel' }]] } }
        );
      } else {
        updateSession(userId, { step: 'awaiting_destination' });
        await typeAndSend(bot, chatId,
          [buildProgressBar(3, 4), '', t.apply.step3].join('\n'),
          { reply_markup: applyDestKB(locale) }
        );
      }
    }

    else if (session.step === 'awaiting_dates') {
      updateSession(userId, { step: 'awaiting_confirm', application: { ...session.application, dates: text } });
      const s = getSession(userId);
      const summary = formatApplicationSummary(
        { name: s.application.fullName, phone: s.application.phone, destination: s.application.destination, dates: s.application.dates },
        { summary: t.apply.summary, summaryName: t.apply.summaryName, summaryPhone: t.apply.summaryPhone, summaryDest: t.apply.summaryDest, summaryDates: t.apply.summaryDates }
      );

      // Loading animation
      const loadMsg = await bot.sendMessage(chatId, '⏳');
      await sleep(400);
      try { await bot.editMessageText('⏳...', { chat_id: chatId, message_id: loadMsg.message_id }); } catch { /* */ }
      await sleep(400);
      try {
        await bot.editMessageText(summary, { chat_id: chatId, message_id: loadMsg.message_id, parse_mode: 'Markdown', reply_markup: applyConfirmKB(locale) });
      } catch {
        await bot.sendMessage(chatId, summary, { parse_mode: 'Markdown', reply_markup: applyConfirmKB(locale) });
      }
    }

    else if (session.step === 'idle') {
      await typeAndSend(bot, chatId, '▸ ' + menuPrompt(locale), { reply_markup: mainMenuKB(locale) });
    }
  });

  /* ─── CONTACT SHARE ─── */
  bot.on('contact', async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from!.id;
    const session = getSession(userId);
    if (session.step !== 'awaiting_phone') return;
    const phone = msg.contact!.phone_number;
    const locale = session.locale;
    const t = dictionaries[locale];

    updateSession(userId, { application: { ...session.application, phone } });
    await bot.sendMessage(chatId, '✓', { reply_markup: { remove_keyboard: true } });

    if (session.application.destination) {
      updateSession(userId, { step: 'awaiting_dates' });
      await typeAndSend(bot, chatId,
        [buildProgressBar(4, 4), '', `✅ ${session.application.destination}`, '', t.apply.step4, '', `_${t.apply.datePlaceholder}_`].join('\n'),
        { reply_markup: { inline_keyboard: [[{ text: t.apply.cancel, callback_data: 'apply:cancel' }]] } }
      );
    } else {
      updateSession(userId, { step: 'awaiting_destination' });
      await typeAndSend(bot, chatId,
        [buildProgressBar(3, 4), '', t.apply.step3].join('\n'),
        { reply_markup: applyDestKB(locale) }
      );
    }
  });

  /* ─── ERROR HANDLER ─── */
  bot.on('polling_error', (err) => {
    console.error('Polling error:', err.message);
  });

  return bot;
}

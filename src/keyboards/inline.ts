import { Markup } from 'telegraf';
import { InlineKeyboardButton } from 'telegraf/types';
import { Locale } from '../types';
import { dictionaries } from '../data/i18n';
import { destinations } from '../data/destinations';
import { faqItems } from '../data/faq';
import { config } from '../config';

type InlineButton = InlineKeyboardButton.CallbackButton | InlineKeyboardButton.UrlButton;

/**
 * Main menu keyboard
 */
export function mainMenuKeyboard(locale: Locale) {
  const t = dictionaries[locale].menu;
  return Markup.inlineKeyboard([
    [Markup.button.callback(t.destinations, 'menu:destinations')],
    [Markup.button.callback(t.apply, 'menu:apply')],
    [
      Markup.button.callback(t.faq, 'menu:faq'),
      Markup.button.callback(t.contacts, 'menu:contacts'),
    ],
    [Markup.button.callback(t.language, 'menu:language')],
    [Markup.button.url(t.website, config.websiteUrl)],
  ]);
}

/**
 * Destinations grid keyboard
 */
export function destinationsKeyboard(locale: Locale) {
  const t = dictionaries[locale].menu;

  // Create 2-column grid of destination buttons
  const buttons: InlineButton[][] = [];
  for (let i = 0; i < destinations.length; i += 2) {
    const row: InlineButton[] = [
      Markup.button.callback(
        `${destinations[i].emoji} ${destinations[i].name[locale]}`,
        `dest:${destinations[i].slug}`
      ),
    ];
    if (i + 1 < destinations.length) {
      row.push(
        Markup.button.callback(
          `${destinations[i + 1].emoji} ${destinations[i + 1].name[locale]}`,
          `dest:${destinations[i + 1].slug}`
        )
      );
    }
    buttons.push(row);
  }

  buttons.push([Markup.button.callback(t.backToMenu, 'menu:main')]);
  return Markup.inlineKeyboard(buttons);
}

/**
 * Single destination detail keyboard
 */
export function destinationDetailKeyboard(slug: string, locale: Locale) {
  const t = dictionaries[locale];
  const dest = destinations.find((d) => d.slug === slug)!;
  const buttons: InlineButton[][] = [];

  // Program buttons
  if (dest.programs.length > 0) {
    dest.programs.forEach((prog) => {
      buttons.push([
        Markup.button.callback(
          `📚 ${prog.title[locale]}`,
          `prog:${prog.id}`
        ),
      ]);
    });
  }

  buttons.push([
    Markup.button.callback(t.destinations.applyNow, `apply:dest:${slug}`),
  ]);
  buttons.push([
    Markup.button.callback(t.menu.backToDestinations, 'menu:destinations'),
    Markup.button.callback(t.menu.backToMenu, 'menu:main'),
  ]);

  return Markup.inlineKeyboard(buttons);
}

/**
 * Program detail keyboard
 */
export function programDetailKeyboard(programId: string, locale: Locale) {
  const t = dictionaries[locale];
  // Find the destination that contains this program
  const dest = destinations.find((d) =>
    d.programs.some((p) => p.id === programId)
  );

  const buttons: InlineButton[][] = [
    [Markup.button.callback(t.destinations.applyNow, `apply:prog:${programId}`)],
  ];

  if (dest) {
    buttons.push([
      Markup.button.callback(
        `← ${dest.emoji} ${dest.name[locale]}`,
        `dest:${dest.slug}`
      ),
    ]);
  }

  buttons.push([Markup.button.callback(t.menu.backToMenu, 'menu:main')]);
  return Markup.inlineKeyboard(buttons);
}

/**
 * FAQ list keyboard
 */
export function faqListKeyboard(locale: Locale) {
  const t = dictionaries[locale].menu;
  const buttons: InlineButton[][] = faqItems.map((item) => [
    Markup.button.callback(item.question[locale], `faq:${item.id}`),
  ]);
  buttons.push([Markup.button.callback(t.backToMenu, 'menu:main')]);
  return Markup.inlineKeyboard(buttons);
}

/**
 * FAQ answer keyboard (back to list + main menu)
 */
export function faqAnswerKeyboard(locale: Locale) {
  const t = dictionaries[locale];
  return Markup.inlineKeyboard([
    [Markup.button.callback(t.faq.backToList, 'menu:faq')],
    [Markup.button.callback(t.menu.backToMenu, 'menu:main')],
  ]);
}

/**
 * Contacts keyboard with external links
 */
export function contactsKeyboard(locale: Locale) {
  const t = dictionaries[locale];
  return Markup.inlineKeyboard([
    [Markup.button.url(t.contacts.whatsapp, config.brand.whatsapp)],
    [Markup.button.url(t.contacts.instagram, config.brand.instagram)],
    [Markup.button.url(t.contacts.phone, `tel:${config.brand.phone.replace(/[\s()-]/g, '')}`)],
    [Markup.button.url(t.contacts.website, config.websiteUrl)],
    [Markup.button.callback(t.menu.backToMenu, 'menu:main')],
  ]);
}

/**
 * Language selection keyboard
 */
export function languageKeyboard() {
  return Markup.inlineKeyboard([
    [
      Markup.button.callback('🇷🇺  Русский', 'lang:ru'),
      Markup.button.callback('🇰🇿  Қазақша', 'lang:kz'),
      Markup.button.callback('🇬🇧  English', 'lang:en'),
    ],
  ]);
}

/**
 * Application wizard: destination selection
 */
export function applyDestinationKeyboard(locale: Locale) {
  const t = dictionaries[locale];
  const buttons: InlineButton[][] = [];
  for (let i = 0; i < destinations.length; i += 2) {
    const row: InlineButton[] = [
      Markup.button.callback(
        `${destinations[i].emoji} ${destinations[i].name[locale]}`,
        `apply:select:${destinations[i].slug}`
      ),
    ];
    if (i + 1 < destinations.length) {
      row.push(
        Markup.button.callback(
          `${destinations[i + 1].emoji} ${destinations[i + 1].name[locale]}`,
          `apply:select:${destinations[i + 1].slug}`
        )
      );
    }
    buttons.push(row);
  }
  buttons.push([Markup.button.callback(t.apply.cancel, 'apply:cancel')]);
  return Markup.inlineKeyboard(buttons);
}

/**
 * Application wizard: confirmation
 */
export function applyConfirmKeyboard(locale: Locale) {
  const t = dictionaries[locale].apply;
  return Markup.inlineKeyboard([
    [
      Markup.button.callback(t.confirm, 'apply:confirm'),
      Markup.button.callback(t.cancel, 'apply:cancel'),
    ],
  ]);
}

/**
 * Application wizard: share contact (reply keyboard, not inline)
 */
export function shareContactKeyboard(locale: Locale) {
  const t = dictionaries[locale].apply;
  return Markup.keyboard([
    [Markup.button.contactRequest(t.shareContact)],
  ]).oneTime().resize();
}

/**
 * After-success keyboard
 */
export function afterSuccessKeyboard(locale: Locale) {
  const t = dictionaries[locale].menu;
  return Markup.inlineKeyboard([
    [Markup.button.callback(t.destinations, 'menu:destinations')],
    [Markup.button.callback(t.backToMenu, 'menu:main')],
  ]);
}

import dotenv from 'dotenv';
dotenv.config();

export const config = {
  botToken: process.env.BOT_TOKEN || '',
  adminChatId: process.env.ADMIN_CHAT_ID || '',
  websiteUrl: process.env.WEBSITE_URL || 'https://altyngasyr.com',

  /* Animation timing (ms) */
  timing: {
    typingDelay: 600,
    shortPause: 400,
    mediumPause: 800,
    longPause: 1200,
    progressStep: 350,
  },

  /* Branding */
  brand: {
    name: 'Altyn Gasyr',
    phone: '+7 (708) 111-46-30',
    phoneClean: '77081114630',
    whatsapp: 'https://wa.me/77081114630',
    instagram: 'https://www.instagram.com/altyn_gasyr_ortalygy2',
    instagramHandle: '@altyn_gasyr_ortalygy2',
    telegramSupport: 'https://t.me/dinazavr777',
    supportHandle: '@dinazavr777',
  },

  /* WhatsApp pre-filled messages */
  whatsappMessages: {
    ru: 'Здравствуйте! Пишу вам из Telegram-бота Altyn Gasyr 🌍\n\nИнтересуюсь международными программами повышения квалификации. Хотел(а) бы узнать подробнее о доступных направлениях и ближайших датах.\n\nСпасибо!',
    kz: 'Сәлеметсіз бе! Altyn Gasyr Telegram-ботынан жазып тұрмын 🌍\n\nБіліктілікті арттырудың халықаралық бағдарламаларына қызығушылық танытамын. Қол жетімді бағыттар мен жақын күндер туралы толығырақ білгім келеді.\n\nРахмет!',
    en: 'Hello! I am writing from the Altyn Gasyr Telegram bot 🌍\n\nI am interested in international professional development programs. I would like to learn more about available destinations and upcoming dates.\n\nThank you!',
  },
};

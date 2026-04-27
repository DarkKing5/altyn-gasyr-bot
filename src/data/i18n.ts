import { Locale } from '../types';

export interface BotDictionary {
  welcome: {
    greeting: string;
    subtitle: string;
    tagline: string;
  };
  menu: {
    destinations: string;
    programs: string;
    faq: string;
    contacts: string;
    language: string;
    apply: string;
    back: string;
    backToMenu: string;
    backToDestinations: string;
    website: string;
  };
  destinations: {
    title: string;
    chooseCity: string;
    university: string;
    highlights: string;
    viewPrograms: string;
    applyNow: string;
  };
  programs: {
    title: string;
    dates: string;
    duration: string;
    level: string;
    included: string;
    noPrograms: string;
  };
  apply: {
    title: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    datePlaceholder: string;
    shareContact: string;
    confirm: string;
    cancel: string;
    edit: string;
    summary: string;
    summaryName: string;
    summaryPhone: string;
    summaryDest: string;
    summaryDates: string;
    success: string;
    successSub: string;
    cancelled: string;
    progress: string;
  };
  faq: {
    title: string;
    backToList: string;
  };
  contacts: {
    title: string;
    subtitle: string;
    whatsapp: string;
    instagram: string;
    phone: string;
    website: string;
  };
  language: {
    title: string;
    changed: string;
  };
  errors: {
    generic: string;
    invalidInput: string;
  };
}

export const dictionaries: Record<Locale, BotDictionary> = {
  ru: {
    welcome: {
      greeting: '✦ Добро пожаловать в *ALTYN GASYR*',
      subtitle: 'Международный центр академического образования и профессионального развития',
      tagline: '🌍 Турция · ОАЭ · Грузия · Азербайджан · Казахстан',
    },
    menu: {
      destinations: '🌍  Направления',
      programs: '📋  Все программы',
      faq: '❓  Вопросы и ответы',
      contacts: '📞  Связаться с нами',
      language: '🌐  Язык / Тіл / Lang',
      apply: '📝  Подать заявку',
      back: '← Назад',
      backToMenu: '🏠 Главное меню',
      backToDestinations: '← К направлениям',
      website: '🌐 Наш сайт',
    },
    destinations: {
      title: '🌍 *Направления*',
      chooseCity: 'Выберите город, чтобы узнать подробности:',
      university: '🏛 Университет',
      highlights: '✦ Особенности',
      viewPrograms: '📋  Программы',
      applyNow: '📝  Подать заявку',
    },
    programs: {
      title: '📋 *Программы*',
      dates: '📅 Даты',
      duration: '⏱ Длительность',
      level: '🎓 Уровень',
      included: '✦ Включено',
      noPrograms: 'Программы в разработке. Свяжитесь с нами для получения актуальной информации.',
    },
    apply: {
      title: '📝 *Подать заявку*',
      step1: '*Шаг 1 из 4* — Ваше полное имя',
      step2: '*Шаг 2 из 4* — Номер телефона',
      step3: '*Шаг 3 из 4* — Выберите направление',
      step4: '*Шаг 4 из 4* — Предпочтительные даты',
      namePlaceholder: 'Введите ваше полное имя (ФИО):',
      phonePlaceholder: 'Введите номер телефона или нажмите кнопку ниже:',
      datePlaceholder: 'Когда вы хотели бы поехать?\n\n_Например: «Июнь 2026» или «Любые даты»_',
      shareContact: '📱 Отправить контакт',
      confirm: '✅ Подтвердить',
      cancel: '❌ Отменить',
      edit: '✏️ Изменить',
      summary: '📋 *Проверьте вашу заявку:*',
      summaryName: '👤 Имя',
      summaryPhone: '📱 Телефон',
      summaryDest: '🌍 Направление',
      summaryDates: '📅 Даты',
      success: '✅ *Заявка отправлена!*',
      successSub: 'Наш консьерж свяжется с вами в течение 30 минут.\n\nА пока вы можете ознакомиться с нашими направлениями подробнее.',
      cancelled: '❌ Заявка отменена. Вы можете начать заново в любое время.',
      progress: '▓',
    },
    faq: {
      title: '❓ *Вопросы и ответы*',
      backToList: '← К списку вопросов',
    },
    contacts: {
      title: '📞 *Связаться с нами*',
      subtitle: 'Выберите удобный канал связи.\nМы ответим в течение 5 минут в рабочее время.',
      whatsapp: '💬 WhatsApp',
      instagram: '📸 Instagram',
      phone: '📞 Позвонить',
      website: '🌐 Сайт',
    },
    language: {
      title: '🌐 *Выберите язык:*',
      changed: '✅ Язык изменён на *Русский*',
    },
    errors: {
      generic: '⚠️ Произошла ошибка. Попробуйте ещё раз.',
      invalidInput: '⚠️ Некорректный ввод. Пожалуйста, попробуйте ещё раз.',
    },
  },

  kz: {
    welcome: {
      greeting: '✦ *ALTYN GASYR*-ға қош келдіңіз',
      subtitle: 'Академиялық білім беру және кәсіби даму халықаралық орталығы',
      tagline: '🌍 Түркия · БАЭ · Грузия · Әзірбайжан · Қазақстан',
    },
    menu: {
      destinations: '🌍  Бағыттар',
      programs: '📋  Барлық бағдарламалар',
      faq: '❓  Сұрақ-жауап',
      contacts: '📞  Бізбен байланыс',
      language: '🌐  Язык / Тіл / Lang',
      apply: '📝  Өтінім беру',
      back: '← Артқа',
      backToMenu: '🏠 Басты мәзір',
      backToDestinations: '← Бағыттарға',
      website: '🌐 Біздің сайт',
    },
    destinations: {
      title: '🌍 *Бағыттар*',
      chooseCity: 'Толығырақ білу үшін қаланы таңдаңыз:',
      university: '🏛 Университет',
      highlights: '✦ Ерекшеліктер',
      viewPrograms: '📋  Бағдарламалар',
      applyNow: '📝  Өтінім беру',
    },
    programs: {
      title: '📋 *Бағдарламалар*',
      dates: '📅 Күндер',
      duration: '⏱ Ұзақтығы',
      level: '🎓 Деңгей',
      included: '✦ Кіреді',
      noPrograms: 'Бағдарламалар әзірлену үстінде. Өзекті ақпарат алу үшін бізбен хабарласыңыз.',
    },
    apply: {
      title: '📝 *Өтінім беру*',
      step1: '*1-қадам (4-тен)* — Толық атыңыз',
      step2: '*2-қадам (4-тен)* — Телефон нөміріңіз',
      step3: '*3-қадам (4-тен)* — Бағытты таңдаңыз',
      step4: '*4-қадам (4-тен)* — Қолайлы күндер',
      namePlaceholder: 'Толық атыңызды жазыңыз (ТАӘ):',
      phonePlaceholder: 'Телефон нөмірін жазыңыз немесе төмендегі батырманы басыңыз:',
      datePlaceholder: 'Қашан баратын едіңіз?\n\n_Мысалы: «Маусым 2026» немесе «Кез келген күн»_',
      shareContact: '📱 Контактты жіберу',
      confirm: '✅ Растау',
      cancel: '❌ Бас тарту',
      edit: '✏️ Өзгерту',
      summary: '📋 *Өтінімді тексеріңіз:*',
      summaryName: '👤 Аты',
      summaryPhone: '📱 Телефон',
      summaryDest: '🌍 Бағыт',
      summaryDates: '📅 Күндер',
      success: '✅ *Өтінім жіберілді!*',
      successSub: 'Біздің консьерж сізбен 30 минут ішінде хабарласады.\n\nСол уақытта біздің бағыттармен танысып шығыңыз.',
      cancelled: '❌ Өтінім жойылды. Кез келген уақытта қайта бастай аласыз.',
      progress: '▓',
    },
    faq: {
      title: '❓ *Сұрақ-жауап*',
      backToList: '← Сұрақтар тізіміне',
    },
    contacts: {
      title: '📞 *Бізбен байланыс*',
      subtitle: 'Ыңғайлы байланыс арнасын таңдаңыз.\nЖұмыс уақытында 5 минут ішінде жауап береміз.',
      whatsapp: '💬 WhatsApp',
      instagram: '📸 Instagram',
      phone: '📞 Қоңырау шалу',
      website: '🌐 Сайт',
    },
    language: {
      title: '🌐 *Тілді таңдаңыз:*',
      changed: '✅ Тіл *Қазақша* болып өзгертілді',
    },
    errors: {
      generic: '⚠️ Қате орын алды. Қайта көріңіз.',
      invalidInput: '⚠️ Қате енгізу. Қайта көріңіз.',
    },
  },

  en: {
    welcome: {
      greeting: '✦ Welcome to *ALTYN GASYR*',
      subtitle: 'International Center for Academic Education and Professional Development',
      tagline: '🌍 Turkey · UAE · Georgia · Azerbaijan · Kazakhstan',
    },
    menu: {
      destinations: '🌍  Destinations',
      programs: '📋  All Programs',
      faq: '❓  FAQ',
      contacts: '📞  Contact Us',
      language: '🌐  Язык / Тіл / Lang',
      apply: '📝  Apply Now',
      back: '← Back',
      backToMenu: '🏠 Main Menu',
      backToDestinations: '← To Destinations',
      website: '🌐 Our Website',
    },
    destinations: {
      title: '🌍 *Destinations*',
      chooseCity: 'Choose a city to learn more:',
      university: '🏛 University',
      highlights: '✦ Highlights',
      viewPrograms: '📋  Programs',
      applyNow: '📝  Apply Now',
    },
    programs: {
      title: '📋 *Programs*',
      dates: '📅 Dates',
      duration: '⏱ Duration',
      level: '🎓 Level',
      included: '✦ Included',
      noPrograms: 'Programs are being developed. Contact us for current information.',
    },
    apply: {
      title: '📝 *Apply Now*',
      step1: '*Step 1 of 4* — Your full name',
      step2: '*Step 2 of 4* — Phone number',
      step3: '*Step 3 of 4* — Choose destination',
      step4: '*Step 4 of 4* — Preferred dates',
      namePlaceholder: 'Enter your full name:',
      phonePlaceholder: 'Enter your phone number or tap the button below:',
      datePlaceholder: 'When would you like to go?\n\n_For example: "June 2026" or "Any dates"_',
      shareContact: '📱 Share Contact',
      confirm: '✅ Confirm',
      cancel: '❌ Cancel',
      edit: '✏️ Edit',
      summary: '📋 *Review your application:*',
      summaryName: '👤 Name',
      summaryPhone: '📱 Phone',
      summaryDest: '🌍 Destination',
      summaryDates: '📅 Dates',
      success: '✅ *Application submitted!*',
      successSub: 'Our concierge will contact you within 30 minutes.\n\nMeanwhile, feel free to explore our destinations.',
      cancelled: '❌ Application cancelled. You can start again any time.',
      progress: '▓',
    },
    faq: {
      title: '❓ *FAQ*',
      backToList: '← Back to questions',
    },
    contacts: {
      title: '📞 *Contact Us*',
      subtitle: 'Choose your preferred channel.\nWe respond within 5 minutes during business hours.',
      whatsapp: '💬 WhatsApp',
      instagram: '📸 Instagram',
      phone: '📞 Call Us',
      website: '🌐 Website',
    },
    language: {
      title: '🌐 *Choose language:*',
      changed: '✅ Language changed to *English*',
    },
    errors: {
      generic: '⚠️ An error occurred. Please try again.',
      invalidInput: '⚠️ Invalid input. Please try again.',
    },
  },
};

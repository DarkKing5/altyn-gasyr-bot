import { Destination } from '../types';

export const destinations: Destination[] = [
  {
    slug: 'istanbul',
    emoji: '🇹🇷',
    name: { ru: 'Стамбул', kz: 'Стамбұл', en: 'Istanbul' },
    country: { ru: 'Турция', kz: 'Түркия', en: 'Turkey' },
    university: 'Bahçeşehir University',
    image: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=1920&q=85&fit=crop',
    programs: [
      {
        id: 'ist-1',
        title: { ru: 'Педагогика и инновации', kz: 'Педагогика және инновациялар', en: 'Pedagogy & Innovation' },
        dates: '15.06 – 29.06.2026',
        duration: { ru: '2 недели', kz: '2 апта', en: '2 weeks' },
        level: { ru: 'Преподаватели ВУЗов', kz: 'ЖОО оқытушылары', en: 'University Lecturers' },
        included: {
          ru: ['Проживание 4★', 'Сертификат BAU', 'Трансфер', 'Культурная программа', 'Нетворкинг-ужины'],
          kz: ['4★ тұру', 'BAU сертификаты', 'Трансфер', 'Мәдени бағдарлама', 'Нетворкинг-кештер'],
          en: ['4★ Accommodation', 'BAU Certificate', 'Transfers', 'Cultural Program', 'Networking Dinners'],
        },
      },
      {
        id: 'ist-2',
        title: { ru: 'AI в образовании', kz: 'Білім берудегі AI', en: 'AI in Education' },
        dates: '01.07 – 14.07.2026',
        duration: { ru: '2 недели', kz: '2 апта', en: '2 weeks' },
        level: { ru: 'Все уровни', kz: 'Барлық деңгей', en: 'All Levels' },
        included: {
          ru: ['Проживание 4★', 'Сертификат BAU', 'Трансфер', 'Экскурсии', 'Мастер-классы'],
          kz: ['4★ тұру', 'BAU сертификаты', 'Трансфер', 'Экскурсиялар', 'Шеберлік сабақтары'],
          en: ['4★ Accommodation', 'BAU Certificate', 'Transfers', 'Excursions', 'Masterclasses'],
        },
      },
    ],
    highlights: {
      ru: ['Кампус с видом на Босфор', 'BAU Global — 9 стран', '35+ программ', 'Нетворкинг с преподавателями из 12 стран'],
      kz: ['Босфорға қарайтын кампус', 'BAU Global — 9 ел', '35+ бағдарлама', '12 елден оқытушылармен нетворкинг'],
      en: ['Bosphorus-view campus', 'BAU Global — 9 countries', '35+ programs', 'Networking with faculty from 12 countries'],
    },
  },
  {
    slug: 'dubai',
    emoji: '🇦🇪',
    name: { ru: 'Дубай', kz: 'Дубай', en: 'Dubai' },
    country: { ru: 'ОАЭ', kz: 'БАЭ', en: 'UAE' },
    university: 'Murdoch University Dubai',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1920&q=85&fit=crop',
    programs: [
      {
        id: 'dxb-1',
        title: { ru: 'Цифровая трансформация', kz: 'Цифрлық трансформация', en: 'Digital Transformation' },
        dates: '20.05 – 02.06.2026',
        duration: { ru: '2 недели', kz: '2 апта', en: '2 weeks' },
        level: { ru: 'Менеджеры и администраторы', kz: 'Менеджерлер мен әкімшілер', en: 'Managers & Administrators' },
        included: {
          ru: ['Проживание 5★', 'Сертификат Murdoch', 'Визит в Dubai Future Foundation', 'Дубай Молл тур'],
          kz: ['5★ тұру', 'Murdoch сертификаты', 'Dubai Future Foundation-ға визит', 'Дубай Молл тур'],
          en: ['5★ Accommodation', 'Murdoch Certificate', 'Dubai Future Foundation Visit', 'Dubai Mall Tour'],
        },
      },
    ],
    highlights: {
      ru: ['Австралийский диплом', 'Кампус в Dubai Knowledge Park', 'Визит в Dubai Future Foundation', 'Премиальное размещение'],
      kz: ['Австралиялық диплом', 'Dubai Knowledge Park кампусы', 'Dubai Future Foundation визиті', 'Премиум орналастыру'],
      en: ['Australian degree', 'Dubai Knowledge Park campus', 'Dubai Future Foundation visit', 'Premium accommodation'],
    },
  },
  {
    slug: 'batumi',
    emoji: '🇬🇪',
    name: { ru: 'Батуми', kz: 'Батуми', en: 'Batumi' },
    country: { ru: 'Грузия', kz: 'Грузия', en: 'Georgia' },
    university: 'Batumi Shota Rustaveli University',
    image: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=1920&q=85&fit=crop',
    programs: [
      {
        id: 'bat-1',
        title: { ru: 'Инновации в образовании', kz: 'Білім берудегі инновациялар', en: 'Innovation in Education' },
        dates: '10.06 – 22.06.2026',
        duration: { ru: '12 дней', kz: '12 күн', en: '12 days' },
        level: { ru: 'Все уровни', kz: 'Барлық деңгей', en: 'All Levels' },
        included: {
          ru: ['Проживание 4★', 'Сертификат IKSAD', 'Культурная программа', 'Экскурсия по Батуми'],
          kz: ['4★ тұру', 'IKSAD сертификаты', 'Мәдени бағдарлама', 'Батуми экскурсиясы'],
          en: ['4★ Accommodation', 'IKSAD Certificate', 'Cultural Program', 'Batumi Excursion'],
        },
      },
    ],
    highlights: {
      ru: ['Чёрное море', 'Конференции IKSAD', 'Исторический центр Батуми', 'Доступные цены'],
      kz: ['Қара теңіз', 'IKSAD конференциялары', 'Батуми тарихи орталығы', 'Қол жетімді бағалар'],
      en: ['Black Sea coast', 'IKSAD Conferences', 'Historic Batumi center', 'Affordable pricing'],
    },
  },
  {
    slug: 'antalya',
    emoji: '🇹🇷',
    name: { ru: 'Анталия', kz: 'Анталия', en: 'Antalya' },
    country: { ru: 'Турция', kz: 'Түркия', en: 'Turkey' },
    university: 'Akdeniz University',
    image: 'https://images.unsplash.com/photo-1602941525421-8f8b81d3edbb?w=1920&q=85&fit=crop',
    programs: [
      {
        id: 'ant-1',
        title: { ru: 'Методика преподавания', kz: 'Оқыту әдістемесі', en: 'Teaching Methodology' },
        dates: '08.07 – 20.07.2026',
        duration: { ru: '12 дней', kz: '12 күн', en: '12 days' },
        level: { ru: 'Преподаватели колледжей', kz: 'Колледж оқытушылары', en: 'College Lecturers' },
        included: {
          ru: ['Проживание 4★', 'Сертификат Akdeniz', 'Средиземное море', 'Экскурсии'],
          kz: ['4★ тұру', 'Akdeniz сертификаты', 'Жерорта теңізі', 'Экскурсиялар'],
          en: ['4★ Accommodation', 'Akdeniz Certificate', 'Mediterranean Sea', 'Excursions'],
        },
      },
    ],
    highlights: {
      ru: ['Средиземноморское побережье', '60 000+ студентов', 'Международное признание', 'Курорт + обучение'],
      kz: ['Жерорта теңізі жағалауы', '60 000+ студент', 'Халықаралық тану', 'Курорт + оқу'],
      en: ['Mediterranean coast', '60,000+ students', 'International recognition', 'Resort + education'],
    },
  },
  {
    slug: 'baku',
    emoji: '🇦🇿',
    name: { ru: 'Баку', kz: 'Баку', en: 'Baku' },
    country: { ru: 'Азербайджан', kz: 'Әзірбайжан', en: 'Azerbaijan' },
    university: 'Azerbaijan State Pedagogical University',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1920&q=85&fit=crop',
    programs: [
      {
        id: 'bak-1',
        title: { ru: 'Компаративная педагогика', kz: 'Салыстырмалы педагогика', en: 'Comparative Pedagogy' },
        dates: '15.09 – 27.09.2026',
        duration: { ru: '12 дней', kz: '12 күн', en: '12 days' },
        level: { ru: 'Все уровни', kz: 'Барлық деңгей', en: 'All Levels' },
        included: {
          ru: ['Проживание 4★', 'Сертификат ADPU', 'Старый город Баку', 'Культурная программа'],
          kz: ['4★ тұру', 'ADPU сертификаты', 'Баку ескі қаласы', 'Мәдени бағдарлама'],
          en: ['4★ Accommodation', 'ADPU Certificate', 'Old City of Baku', 'Cultural Program'],
        },
      },
    ],
    highlights: {
      ru: ['Пламенные Башни', 'Старый город — UNESCO', 'Каспийское побережье', 'Близость к Казахстану'],
      kz: ['Жалынды мұнаралар', 'Ескі қала — UNESCO', 'Каспий жағалауы', 'Қазақстанға жақындық'],
      en: ['Flame Towers', 'Old City — UNESCO', 'Caspian coast', 'Close to Kazakhstan'],
    },
  },
  {
    slug: 'almaty',
    emoji: '🇰🇿',
    name: { ru: 'Алматы', kz: 'Алматы', en: 'Almaty' },
    country: { ru: 'Казахстан', kz: 'Қазақстан', en: 'Kazakhstan' },
    university: 'Satbayev University',
    image: 'https://images.unsplash.com/photo-1577643816920-65b43ba99fba?w=1920&q=85&fit=crop',
    programs: [
      {
        id: 'alm-1',
        title: { ru: 'Местные семинары', kz: 'Жергілікті семинарлар', en: 'Local Seminars' },
        dates: '01.03 – 30.11.2026',
        duration: { ru: 'По расписанию', kz: 'Кесте бойынша', en: 'Scheduled' },
        level: { ru: 'Все уровни', kz: 'Барлық деңгей', en: 'All Levels' },
        included: {
          ru: ['Семинарский зал', 'Материалы', 'Сертификат', 'Кофе-брейки'],
          kz: ['Семинар залы', 'Материалдар', 'Сертификат', 'Кофе-брейктер'],
          en: ['Seminar Hall', 'Materials', 'Certificate', 'Coffee Breaks'],
        },
      },
    ],
    highlights: {
      ru: ['Головной офис', 'Локальные мероприятия', 'Подготовка к стажировкам', 'Консультации'],
      kz: ['Бас кеңсе', 'Жергілікті іс-шаралар', 'Тағылымдамаға дайындық', 'Кеңестер'],
      en: ['Headquarters', 'Local events', 'Internship prep', 'Consultations'],
    },
  },
];

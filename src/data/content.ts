export type Lang = 'uz' | 'ru' | 'en';

export interface ServiceItem {
  id: string;
  num: string;
  image?: string;
  category: Record<Lang, string>;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  specs: Record<Lang, [string, string]>;
  duration: Record<Lang, string>;
}

export interface ProcessStep {
  num: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export const BRAND = {
  name: 'PRIDE DETAILING',
  sub: 'RRH · Toshkent',
  phoneDisplay: '+998 90 045 88 33',
  phoneHref: 'tel:+998900458833',
  instagram: 'https://www.instagram.com/pride_detailing_uz/',
  telegram: 'https://t.me/pride_detailing_uz',
  maps: 'https://maps.app.goo.gl/1MTw1mwWiyEgcUq98',
  heroImage: '/src/assets/images/hero_supercar_detailing_1796119054584.jpg',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'polirovka',
    num: '01',
    image: '/src/assets/images/service_paint_polishing_1796119056866.jpg',
    category: {
      uz: 'Kuzov restavratsiyasi',
      ru: 'Коррекция кузова',
      en: 'Paint Correction',
    },
    title: {
      uz: 'Chuqur Polirovka',
      ru: 'Глубокая полировка',
      en: 'Multi-Stage Polishing',
    },
    summary: {
      uz: 'Zavod lak qatlamini asragan holda mayda chiziq va gologrammalarni 95% gacha bartaraf etib, ko‘zgu kabi chuqur yaltirash beramiz.',
      ru: 'Устраняем до 95% царапин и голограмм с сохранением заводского слоя лака, возвращая глубокий зеркальный блеск.',
      en: 'Removes up to 95% of swirl marks and micro-scratches while preserving factory clearcoat depth and optical clarity.',
    },
    specs: {
      uz: ['RUPES BigFoot tizimi', 'Koch-Chemie pastalari'],
      ru: ['Система RUPES BigFoot', 'Пасты Koch-Chemie'],
      en: ['RUPES BigFoot System', 'Koch-Chemie Compounds'],
    },
    duration: {
      uz: '24–36 soat',
      ru: '24–36 часов',
      en: '24–36 hrs',
    },
  },
  {
    id: 'keramika',
    num: '02',
    image: '/src/assets/images/service_ceramic_coating_1796119055247.jpg',
    category: {
      uz: 'Nano-himoya',
      ru: 'Нано-защита',
      en: 'Ceramic Armor',
    },
    title: {
      uz: 'Keramika & Grafen',
      ru: 'Керамика и Графен',
      en: 'Ceramic & Graphene',
    },
    summary: {
      uz: '9H va 10H qattiqlikdagi qoplama suv, chang, quyosh nuri va kimyoviy reagentlardan 3 yilgacha ishonchli himoya yaratadi.',
      ru: 'Покрытие твёрдостью 9H и 10H создаёт мощный гидрофобный барьер от воды, пыли, ультрафиолета и реагентов.',
      en: '9H & 10H graphene ceramic shield delivering intense hydrophobicity, UV resistance, and chemical protection.',
    },
    specs: {
      uz: ['10H Grafen formula', 'IQ pechda qotirish'],
      ru: ['Формула 10H Графен', 'Инфракрасная сушка'],
      en: ['10H Graphene Formula', 'Infrared Curing'],
    },
    duration: {
      uz: '2–3 yil kafolat',
      ru: 'Гарантия 2–3 года',
      en: '2–3 yr shield',
    },
  },
  {
    id: 'ximchistka',
    num: '03',
    image: '/src/assets/images/service_interior_leather_1796119057115.jpg',
    category: {
      uz: 'Interyer parvarishi',
      ru: 'Уход за салоном',
      en: 'Interior Restoration',
    },
    title: {
      uz: 'Deteyling Ximchistka',
      ru: 'Детейлинг химчистка',
      en: 'Deep Interior Cleaning',
    },
    summary: {
      uz: 'Tornador va quruq bug‘ bilan chuqur tozalash, Nappa terini oziqlantirish va ozon yordamida hidlarni butunlay yo‘qotish.',
      ru: 'Глубокая чистка Tornador и сухим паром, уход за кожей Nappa и озонирование салона от любых запахов.',
      en: 'Precision Tornador & dry-steam extraction, Nappa leather conditioning, and medical-grade ozone purification.',
    },
    specs: {
      uz: ['160°C bug‘ sterilizatsiyasi', 'Ozon (O3) tozalash'],
      ru: ['Стерилизация паром 160°C', 'Озонация (O3)'],
      en: ['160°C Steam Sanitization', 'O3 Odor Removal'],
    },
    duration: {
      uz: '12–18 soat',
      ru: '12–18 часов',
      en: '12–18 hrs',
    },
  },
  {
    id: 'bron-plyonka',
    num: '04',
    image: '/src/assets/images/service_ppf_armor_1796119057477.jpg',
    category: {
      uz: 'Fizik himoya',
      ru: 'Бронирование',
      en: 'Impact Protection',
    },
    title: {
      uz: 'Antigraviy Bron Plyonka',
      ru: 'Бронеплёнка PPF',
      en: 'Paint Protection Film',
    },
    summary: {
      uz: 'Tosh zarbalari va tirnalishlardan 100% saqlovchi, issiqda o‘z-o‘zini tiklaydigan 215 mikronli premium poliuretan plyonka.',
      ru: 'Полиуретановая плёнка 215 мкм с эффектом самовосстановления для максимальной защиты кузова от сколов и царапин.',
      en: '215-micron self-healing thermoplastic urethane film engineered to stop rock chips, road rash, and scratches.',
    },
    specs: {
      uz: ['Self-Healing TPU', 'Plotter aniq kesim'],
      ru: ['Самовосстанавливающийся TPU', 'Лекала по плоттеру'],
      en: ['Self-Healing TPU', 'Precision Plotter Cut'],
    },
    duration: {
      uz: '10 yil kafolat',
      ru: 'Гарантия 10 лет',
      en: '10 yr warranty',
    },
  },
  {
    id: 'shumoizolyatsiya',
    num: '05',
    category: {
      uz: 'Akustik qulaylik',
      ru: 'Акустический комфорт',
      en: 'Acoustic Engineering',
    },
    title: {
      uz: 'Premium Shumoizolyatsiya',
      ru: 'Премиум шумоизоляция',
      en: 'Acoustic Soundproofing',
    },
    summary: {
      uz: '3 qatlamli Comfort Mat tizimi yordamida yo‘l va dvigatel shovqinini 70% gacha pasaytirib, biznes-klass sukunatini ta’minlaymiz.',
      ru: 'Многослойная шумо- и виброизоляция Comfort Mat снижает шум дороги до 70%, создавая тишину бизнес-класса.',
      en: 'Multi-layer Comfort Mat damping and acoustic barriers reduce cabin road noise by up to 70%.',
    },
    specs: {
      uz: ['3-qatlamli sendvich', 'Eshik, pol, arka, tom'],
      ru: ['3-слойный сэндвич', 'Двери, пол, арки, крыша'],
      en: ['3-Layer Sandwich', 'Full Cabin Coverage'],
    },
    duration: {
      uz: '-70% shovqin',
      ru: '-70% шума',
      en: '-70% road noise',
    },
  },
  {
    id: 'tonirovka',
    num: '06',
    category: {
      uz: 'Quyoshdan himoya',
      ru: 'Термозащита стёкол',
      en: 'Solar Window Film',
    },
    title: {
      uz: 'Atermal va Maxfiy Tonirovka',
      ru: 'Атермальная тонировка',
      en: 'Ceramic Window Tinting',
    },
    summary: {
      uz: 'AQShning LLumar va SunTek keramik plyonkalari: 99% UV va 95% gacha issiqlik nurlarini to‘sib, salqinlik va maxfiylik beradi.',
      ru: 'Оригинальные плёнки LLumar и SunTek блокируют до 99% УФ и 95% инфракрасного тепла без потери видимости.',
      en: 'Authentic LLumar & SunTek nano-ceramic films blocking 99% UV and up to 95% infrared heat without glare.',
    },
    specs: {
      uz: ['LLumar & SunTek USA', '95% IR issiqlik to‘sig‘i'],
      ru: ['LLumar и SunTek США', 'Защита от тепла до 95%'],
      en: ['LLumar & SunTek USA', 'Up to 95% IR Rejection'],
    },
    duration: {
      uz: '3–4 soat',
      ru: '3–4 часа',
      en: '3–4 hrs',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: {
      uz: 'Diagnostika va 3-fazali yuvish',
      ru: 'Диагностика и 3-фазная мойка',
      en: 'Inspection & 3-Stage Wash',
    },
    desc: {
      uz: 'Bo‘yoq qalinligini mikrometr bilan o‘lchaymiz, har bir detalni maxsus 5000K chiroqlar ostida tekshiramiz.',
      ru: 'Замеряем толщину ЛКП микромером и проводим инспекцию кузова под профессиональным светом 5000K.',
      en: 'Digital paint-depth measurement and 5000K CRI lighting audit before a single pad touches your vehicle.',
    },
  },
  {
    num: '02',
    title: {
      uz: 'Chuqur tozalash va tayyorlov',
      ru: 'Глубокая очистка и подготовка',
      en: 'Decontamination Prep',
    },
    desc: {
      uz: 'Bitum, temir zarrachalari va smolani xavfsiz eritib, sirtni ideal silliq holatga keltiramiz.',
      ru: 'Деликатно удаляем битум, металлические вкрапления и органику для стерильно гладкой поверхности.',
      en: 'Safe iron, tar, and clay decontamination ensures pure bonding for coatings and protection films.',
    },
  },
  {
    num: '03',
    title: {
      uz: 'Changsiz boksda asosiy ish',
      ru: 'Работа в чистом боксе',
      en: 'Clean-Bay Execution',
    },
    desc: {
      uz: 'Polirovka, keramika, PPF yoki akustik izolyatsiya harorat nazoratidagi yopiq boksda bajariladi.',
      ru: 'Полировка, нанесение керамики, оклейка PPF или шумоизоляция выполняются в герметичном боксе.',
      en: 'Correction, ceramic application, or film installation inside a climate-controlled, dust-filtered bay.',
    },
  },
  {
    num: '04',
    title: {
      uz: 'IQ nazorat va topshirish',
      ru: 'ИК-сушка и выдача авто',
      en: 'IR Curing & Handover',
    },
    desc: {
      uz: 'Infraqizil quritishdan so‘ng sifat nazorati o‘tkazilib, keyingi parvarish bo‘yicha tavsiyalar bilan topshiriladi.',
      ru: 'После инфракрасной полимеризации автомобиль проходит финальную проверку качества и выдаётся владельцу.',
      en: 'Short-wave infrared curing followed by final optical inspection and bespoke maintenance briefing.',
    },
  },
];

export const COPY = {
  nav: {
    services: { uz: 'Xizmatlar', ru: 'Услуги', en: 'Services' },
    process: { uz: 'Jarayon', ru: 'Процесс', en: 'Process' },
    contact: { uz: 'Aloqa', ru: 'Контакты', en: 'Contact' },
    bookCta: { uz: 'Yozilish', ru: 'Записаться', en: 'Book Now' },
  },
  hero: {
    eyebrow: {
      uz: 'RRH · Toshkent Premium Deteyling Markazi',
      ru: 'RRH · Премиальный детейлинг-центр в Ташкенте',
      en: 'RRH · Flagship Auto Detailing Studio, Tashkent',
    },
    headline: {
      uz: 'AVTOMOBILINGIZ UCHUN MUKAMMAL HIMOYA VA KO‘ZGU JILO',
      ru: 'БЕЗУПРЕЧНЫЙ БЛЕСК И ЗАЩИТА ВАШЕГО АВТОМОБИЛЯ',
      en: 'CONCOURS-GRADE PROTECTION AND MIRROR FINISH',
    },
    sub: {
      uz: 'Sizga o‘z xizmatlarimiz bilan faoliyat ko‘rsatayotganimizdan mamnunmiz. Polirovka, 10H keramika, PPF bron plyonka va premium interyer parvarishi bitta markazda.',
      ru: 'Рады предложить вам профессиональный уход за автомобилем. Полировка, керамика 10H, бронеплёнка PPF и глубокая химчистка на уровне шоу-рума.',
      en: 'Precision paint correction, 10H graphene ceramics, self-healing PPF armor, and restorative interior craftsmanship engineered for discerning owners.',
    },
    primaryBtn: {
      uz: 'Xizmatga yozilish',
      ru: 'Записаться на сервис',
      en: 'Reserve a Bay',
    },
    callBtn: {
      uz: 'Qo‘ng‘iroq qilish',
      ru: 'Позвонить',
      en: 'Call Studio',
    },
    heroCaption: {
      uz: 'Yopiq toza boks · RUPES & Koch-Chemie standartlari',
      ru: 'Закрытый чистый бокс · Стандарты RUPES и Koch-Chemie',
      en: 'Dust-Free Studio Bay · RUPES & Koch-Chemie Certified',
    },
  },
  metrics: [
    {
      value: '95%',
      label: {
        uz: 'Chiziq va gologrammalarni yo‘qotish',
        ru: 'Устранение царапин и голограмм',
        en: 'Swirl & Defect Removal',
      },
    },
    {
      value: '10 Yil',
      label: {
        uz: 'PPF bron plyonka rasmiy kafolati',
        ru: 'Гарантия на бронеплёнку PPF',
        en: 'Official PPF Warranty',
      },
    },
    {
      value: '-70%',
      label: {
        uz: 'Salondagi yo‘l shovqini kamayishi',
        ru: 'Снижение дорожного шума в салоне',
        en: 'Cabin Noise Reduction',
      },
    },
    {
      value: '10H',
      label: {
        uz: 'Grafen-keramik himoya qattiqligi',
        ru: 'Твёрдость графен-керамики',
        en: 'Graphene Ceramic Hardness',
      },
    },
  ],
  sections: {
    servicesTitle: {
      uz: 'ASOSIY XIZMATLAR',
      ru: 'ОСНОВНЫЕ УСЛУГИ',
      en: 'SIGNATURE SERVICES',
    },
    servicesSub: {
      uz: 'Har bir avtomobil uchun individual texnologik karta va kafolatlangan natija.',
      ru: 'Индивидуальная технологическая карта и гарантированный результат для каждого авто.',
      en: 'Tailored treatment protocols and documented protection for every vehicle class.',
    },
    processTitle: {
      uz: 'ISH STANDARTI VA JARAYON',
      ru: 'СТАНДАРТ РАБОТЫ И ЭТАПЫ',
      en: 'STUDIO PROTOCOL',
    },
    contactTitle: {
      uz: 'RASMIY ALOQA VA VIZITKA',
      ru: 'ПРЯМАЯ СВЯЗЬ И КОНТАКТЫ',
      en: 'DIRECT CONCIERGE & CHANNELS',
    },
    contactSub: {
      uz: 'Sizni kutamiz! Quyidagi rasmiy kanallar orqali ishlarimizni ko‘ring yoki to‘g‘ridan-to‘g‘ri navbat band qiling.',
      ru: 'Будем рады вас видеть! Изучите наши работы или свяжитесь с администратором удобным способом.',
      en: 'We look forward to welcoming you. Explore recent studio transformations or connect directly with our desk.',
    },
  },
  channels: {
    instagram: {
      title: 'INSTAGRAM',
      sub: { uz: 'Bizning ishlarimiz', ru: 'Наши работы', en: 'Studio Portfolio' },
    },
    telegram: {
      title: 'TELEGRAM',
      sub: { uz: 'Bizning kanal', ru: 'Наш Telegram', en: 'Official Channel' },
    },
    location: {
      title: { uz: 'LOKATSIYA', ru: 'ЛОКАЦИЯ', en: 'LOCATION' },
      sub: { uz: 'Bizning manzilimiz', ru: 'Наш адрес на карте', en: 'Open in Maps' },
    },
    phone: {
      title: { uz: 'TELEFON', ru: 'ТЕЛЕФОН', en: 'DIRECT LINE' },
      sub: BRAND.phoneDisplay,
    },
    admin: {
      title: { uz: 'ADMIN BILAN ALOQA', ru: 'СВЯЗЬ С АДМИНОМ', en: 'MESSAGE ADMIN' },
      sub: {
        uz: 'Savollaringizga tezkor javob beramiz',
        ru: 'Ответим на ваши вопросы онлайн',
        en: 'Instant concierge response',
      },
    },
  },
  booking: {
    cardTitle: {
      uz: 'TEZKOR YOZILISH',
      ru: 'БЫСТРАЯ ЗАПИСЬ',
      en: 'QUICK RESERVATION',
    },
    cardDesc: {
      uz: 'Avtomobilingiz modeli va raqamingizni qoldiring — mutaxassisimiz siz bilan bog‘lanadi.',
      ru: 'Оставьте марку авто и номер телефона — администратор подберёт удобное время.',
      en: 'Share your vehicle and phone number — our lead advisor will confirm your bay slot.',
    },
    serviceLabel: { uz: 'Xizmat turi', ru: 'Услуга', en: 'Service' },
    nameLabel: { uz: 'Ismingiz', ru: 'Ваше имя', en: 'Your Name' },
    namePlaceholder: { uz: 'Masalan: Sardor', ru: 'Например: Сардор', en: 'e.g. Sardor' },
    carLabel: { uz: 'Avtomobil modeli', ru: 'Модель авто', en: 'Vehicle Model' },
    carPlaceholder: { uz: 'BMW M5, Malibu 2, Zeekr...', ru: 'BMW M5, Malibu 2, Zeekr...', en: 'Porsche 911, BMW M5...' },
    phoneLabel: { uz: 'Telefon raqam', ru: 'Телефон', en: 'Phone Number' },
    submitBtn: { uz: 'So‘rov yuborish', ru: 'Отправить заявку', en: 'Confirm Request' },
    tgBtn: { uz: 'Telegram orqali yuborish', ru: 'Написать в Telegram', en: 'Send via Telegram' },
    successTitle: {
      uz: 'So‘rovingiz qabul qilindi',
      ru: 'Заявка принята',
      en: 'Request Confirmed',
    },
    successBody: {
      uz: 'Tez orada +998 90 045 88 33 raqamidan siz bilan bog‘lanamiz yoki darhol Telegram orqali yozishingiz mumkin.',
      ru: 'Мы свяжемся с вами в ближайшее время или вы можете сразу написать нам в Telegram.',
      en: 'Our studio advisor will call you shortly, or you can message our desk directly on Telegram.',
    },
    invalidPhone: {
      uz: 'Iltimos, to‘g‘ri telefon raqamini kiriting.',
      ru: 'Пожалуйста, введите корректный номер телефона.',
      en: 'Please enter a valid phone number.',
    },
  },
  footer: {
    rights: {
      uz: 'Barcha huquqlar himoyalangan.',
      ru: 'Все права защищены.',
      en: 'All rights reserved.',
    },
  },
};

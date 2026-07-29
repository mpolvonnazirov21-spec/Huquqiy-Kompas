import { Language } from "../translations";

export interface Book {
  id: string;
  title: string | Record<Language, string>;
  author: string | Record<Language, string>;
  description: string | Record<Language, string>;
  category: 'uzbekistan' | 'international';
  year: string;
  url: string;
  content?: string;
}

export const LITERATURE_DATA: Book[] = [
  {
    id: "const_uzb",
    title: {
      ru: "Конституция Республики Узбекистан",
      uz_lat: "O'zbekiston Respublikasi Konstitutsiyasi",
      uz_cyr: "Ўзбекистон Республикаси Конституцияси",
      en: "Constitution of the Republic of Uzbekistan"
    },
    author: {
      ru: "Государственное издание",
      uz_lat: "Davlat nashri",
      uz_cyr: "Давлат нашри",
      en: "State Edition"
    },
    description: {
      ru: "Основной закон страны, определяющий государственное устройство и права граждан.",
      uz_lat: "Mamlakatning asosiy qonuni, davlat tuzilishi va fuqarolarning huquqlarini belgilaydi.",
      uz_cyr: "Мамлакатнинг асосий қонуни, давлат тузилиши ва фуқароларнинг ҳуқуқларини белгилайди.",
      en: "The fundamental law of the country, defining the state structure and the rights of citizens."
    },
    category: 'uzbekistan',
    year: "2023",
    url: "https://lex.uz/docs/6445147",
    content: "Конституция Республики Узбекистан — основной закон государства..."
  },
  {
    id: "civil_code",
    title: {
      ru: "Гражданский кодекс Республики Узбекистан",
      uz_lat: "O'zbekiston Respublikasi Fuqarolik kodeksi",
      uz_cyr: "Ўзбекистон Республикаси Фуқаролик кодекси",
      en: "Civil Code of the Republic of Uzbekistan"
    },
    author: {
      ru: "Законодательная палата",
      uz_lat: "Qonunchilik palatasi",
      uz_cyr: "Қонунчилик палатаси",
      en: "Legislative Chamber"
    },
    description: {
      ru: "Свод законов, регулирующих имущественные и личные неимущественные отношения.",
      uz_lat: "Mulkdorlik va shaxsiy nomulkiy munosabatlarni tartibga soluvchi qonunlar to'plami.",
      uz_cyr: "Мулкдорлик ва шахсий номулкий муносабатларни тартибга солувчи қонунлар тўплами.",
      en: "A body of laws regulating property and personal non-property relations."
    },
    category: 'uzbekistan',
    year: "1996",
    url: "https://lex.uz/docs/111181",
    content: "Гражданский кодекс Республики Узбекистан регулирует имущественные отношения..."
  },
  {
    id: "labor_code",
    title: {
      ru: "Трудовой кодекс Республики Узбекистан",
      uz_lat: "O'zbekiston Respublikasi Mehnat kodeksi",
      uz_cyr: "Ўзбекистон Республикаси Меҳнат кодекси",
      en: "Labor Code of the Republic of Uzbekistan"
    },
    author: {
      ru: "Законодательная палата",
      uz_lat: "Qonunchilik palatasi",
      uz_cyr: "Қонунчилик палатаси",
      en: "Legislative Chamber"
    },
    description: {
      ru: "Регулирует трудовые отношения, права и обязанности работников и работодателей.",
      uz_lat: "Mehnat munosabatlarini, xodimlar va ish beruvchilarning huquq va majburiyatlarini tartibga soladi.",
      uz_cyr: "Меҳнат муносабатларини, ходимлар va иш берувчиларнинг ҳуқуқ ва мажбуриятларини тартибга солади.",
      en: "Regulates labor relations, rights and obligations of employees and employers."
    },
    category: 'uzbekistan',
    year: "2022",
    url: "https://lex.uz/docs/6257288",
    content: "Трудовой кодекс Республики Узбекистан устанавливает государственные гарантии трудовых прав..."
  },
  {
    id: "family_code",
    title: {
      ru: "Семейный кодекс Республики Узбекистан",
      uz_lat: "O'zbekiston Respublikasi Oila kodeksi",
      uz_cyr: "Ўзбекистон Республикаси Оила кодекси",
      en: "Family Code of the Republic of Uzbekistan"
    },
    author: {
      ru: "Законодательная палата",
      uz_lat: "Qonunchilik palatasi",
      uz_cyr: "Қонунчилик палатаси",
      en: "Legislative Chamber"
    },
    description: {
      ru: "Определяет порядок и условия вступления в брак, прекращения брака и права членов семьи.",
      uz_lat: "Nikoh tuzish, nikohni bekor qilish tartibi va shartlarini hamda oila a'zolarining huquqlarini belgilaydi.",
      uz_cyr: "Никоҳ тузиш, никоҳни бекор қилиш тартиби ва шартларини ҳамда оила аъзоларининг ҳуқуқларини белгилайди.",
      en: "Determines the procedure and conditions for marriage, termination of marriage and the rights of family members."
    },
    category: 'uzbekistan',
    year: "1998",
    url: "https://lex.uz/docs/104720",
    content: "Семейный кодекс Республики Узбекистан регулирует отношения, возникающие из факта брака..."
  },
  {
    id: "criminal_code",
    title: {
      ru: "Уголовный кодекс Республики Узбекистан",
      uz_lat: "O'zbekiston Respublikasi Jinoyat kodeksi",
      uz_cyr: "Ўзбекистон Республикаси Жиноят кодекси",
      en: "Criminal Code of the Republic of Uzbekistan"
    },
    author: {
      ru: "Законодательная палата",
      uz_lat: "Qonunchilik palatasi",
      uz_cyr: "Қонунчилик палатаси",
      en: "Legislative Chamber"
    },
    description: {
      ru: "Устанавливает, какие деяния являются преступлениями и какие наказания за них применяются.",
      uz_lat: "Qaysi qilmishlar jinoyat ekanligini va ular uchun qanday jazolar qo'llanilishini belgilaydi.",
      uz_cyr: "Қайси қилмишлар жиноят эканлигини ва улар учун қандай жазолар қўлланилишини белгилайди.",
      en: "Establishes which acts are crimes and what punishments are applied for them."
    },
    category: 'uzbekistan',
    year: "1994",
    url: "https://lex.uz/docs/111453",
    content: "Уголовный кодекс Республики Узбекистан имеет задачей охрану личности, прав и свобод граждан..."
  },
  {
    id: "udhr",
    title: {
      ru: "Всеобщая декларация прав человека",
      uz_lat: "Inson huquqlari umumjahon deklaratsiyasi",
      uz_cyr: "Инсон ҳуқуқлари умумжаҳон декларацияси",
      en: "Universal Declaration of Human Rights"
    },
    author: {
      ru: "ООН",
      uz_lat: "BMT",
      uz_cyr: "БМТ",
      en: "UN"
    },
    description: {
      ru: "Основополагающий международный документ, провозглашающий права человека.",
      uz_lat: "Inson huquqlarini e'lon qiluvchi asosiy xalqaro hujjat.",
      uz_cyr: "Инсон ҳуқуқларини эълон қилувчи асосий халқаро ҳужжат.",
      en: "A fundamental international document proclaiming human rights."
    },
    category: 'international',
    year: "1948",
    url: "https://www.un.org/ru/about-us/universal-declaration-of-human-rights",
    content: "Всеобщая декларация прав человека — рекомендованный для всех стран-членов ООН документ..."
  },
  {
    id: "iccpr",
    title: {
      ru: "Международный пакт о гражданских и политических правах",
      uz_lat: "Fuqarolik va siyosiy huquqlar to'g'risidagi xalqaro pakt",
      uz_cyr: "Фуқаролик ва сиёсий ҳуқуқлар тўғрисидаги халқаро пакт",
      en: "International Covenant on Civil and Political Rights"
    },
    author: {
      ru: "ООН",
      uz_lat: "BMT",
      uz_cyr: "БМТ",
      en: "UN"
    },
    description: {
      ru: "Многосторонний договор, принятый Генеральной Ассамблеей ООН.",
      uz_lat: "BMT Bosh Assambleyasi tomonidan qabul qilingan ko'p tomonlama shartnoma.",
      uz_cyr: "БМТ Бош Ассамблеяси томонидан қабул қилинган кўп томонлама шартнома.",
      en: "A multilateral treaty adopted by the United Nations General Assembly."
    },
    category: 'international',
    year: "1966",
    url: "https://www.un.org/ru/documents/decl_conv/conventions/pactpol.shtml",
    content: "Международный пакт о гражданских и политических правах — многосторонний договор ООН..."
  },
  {
    id: "cedaw",
    title: {
      ru: "Конвенция о ликвидации всех форм дискриминации в отношении женщин",
      uz_lat: "Xotin-qizlarni kamsitishning barcha shakllariga barham berish то'g'risidagi konventsiya",
      uz_cyr: "Хотин-қизларни камситишнинг барча шаклларига барҳам бериш тўғрисидаги конвенция",
      en: "Convention on the Elimination of All Forms of Discrimination against Women"
    },
    author: {
      ru: "ООН",
      uz_lat: "BMT",
      uz_cyr: "БМТ",
      en: "UN"
    },
    description: {
      ru: "Международный договор, принятый в 1979 году Генеральной Ассамблеей ООН, часто называемый международным биллем о правах женщин.",
      uz_lat: "1979-yilda BMT Bosh Assambleyasi tomonidan qabul qilingan xalqaro shartnoma, ko'pincha ayollar huquqlari to'g'risidagi xalqaro bill deb ataladi.",
      uz_cyr: "1979-йилда БМТ Бош Ассамблеяси томонидан қабул қилинган халқаро шартнома, кўпинча аёллар ҳуқуқлари тўғрисидаги халқаро билл деб аталади.",
      en: "An international treaty adopted in 1979 by the United Nations General Assembly, often described as an international bill of rights for women."
    },
    category: 'international',
    year: "1979",
    url: "https://www.un.org/ru/documents/decl_conv/conventions/cedaw.shtml",
    content: "Конвенция о ликвидации всех форм дискриминации в отношении женщин..."
  }
];

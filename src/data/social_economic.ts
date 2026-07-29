import { Language } from "../translations";

export interface StatusInfo {
  id: string;
  title: string | Record<Language, string>;
  rights: string[] | Record<Language, string[]>;
  duties: string[] | Record<Language, string[]>;
  notes: string | Record<Language, string>;
}

export const SOCIAL_ECONOMIC_RIGHTS = {
  title: {
    ru: "Социально-экономические права и обязанности",
    uz_lat: "Ijtimoiy-iqtisodiy huquq va majburiyatlar",
    uz_cyr: "Ижтимоий-иқтисодий ҳуқуқ ва мажбуриятлар",
    en: "Social-Economic Rights and Duties"
  },
  description: {
    ru: "Подробное руководство по правам, свободам и обязанностям различных категорий лиц в Республике Узбекистан.",
    uz_lat: "O'zbekiston Respublikasidagi turli toifadagi shaxslarning huquqlari, erkinliklari va majburiyatlari bo'yicha batafsil qo'llanma.",
    uz_cyr: "Ўзбекистон Республикасидаги турли тоифадаги шахсларнинг ҳуқуқлари, эркинликлари ва мажбуриятлари бўйича батафсил қўлланма.",
    en: "A detailed guide to the rights, freedoms and duties of various categories of persons in the Republic of Uzbekistan."
  },
  categories: [
    {
      id: "citizens",
      title: {
        ru: "Граждане Республики Узбекистан",
        uz_lat: "O'zbekiston Respublikasi fuqarolari",
        uz_cyr: "Ўзбекистон Республикаси фуқаролари",
        en: "Citizens of the Republic of Uzbekistan"
      },
      rights: {
        ru: [
          "Право на труд, свободный выбор работы и справедливые условия труда (Статья 42 Конституции).",
          "Право на отдых, ограничение рабочего времени и оплачиваемый отпуск (Статья 45 Конституции).",
          "Право на социальное обеспечение в старости, в случае утраты трудоспособности, потери кормильца (Статья 46 Конституции).",
          "Право на квалифицированную медицинскую помощь (Статья 48 Конституции).",
          "Право на образование, бесплатное получение общего среднего образования (Статья 50 Конституции).",
          "Право на частную собственность и ее наследование (Статья 53 Конституции)."
        ],
        uz_lat: [
          "Mehnat qilish, ishni erkin tanlash va adolatli mehnat sharoitlari huquqi (Konstitutsiyaning 42-moddasi).",
          "Dam olish, ish vaqtini cheklash va haq to'lanadigan ta'til huquqi (Konstitutsiyaning 45-moddasi).",
          "Qariganda, mehnat qobiliyatini yo'qotganda, boquvchisidan mahrum bo'lganda ijtimoiy ta'minot huquqi (Konstitutsiyaning 46-moddasi).",
          "Malakali tibbiy yordam olish huquqi (Konstitutsiyaning 48-moddasi).",
          "Bilim olish huquqi, bepul umumiy o'rta ta'lim olish (Konstitutsiyaning 50-moddasi).",
          "Xususiy mulk va uni meros qilib olish huquqi (Konstitutsiyaning 53-moddasi)."
        ],
        uz_cyr: [
          "Меҳнат қилиш, ишни эркин танлаш ва адолатли меҳнат шароитлари ҳуқуқи (Конституциянинг 42-моддаси).",
          "Дам олиш, иш вақтини чеклаш ва ҳақ тўланадиган таътил ҳуқуқи (Конституциянинг 45-моддаси).",
          "Қариганда, меҳнат қобилиятини йўқотганда, боқувчисидан маҳрум бўлганда иjtimoiy таъминот ҳуқуқи (Конституциянинг 46-моддаси).",
          "Малакали тиббий ёрдам олиш ҳуқуқи (Конституциянинг 48-моддаси).",
          "Билим олиш ҳуқуқи, бепул умумий ўрта таълим олиш (Конституциянинг 50-моддаси).",
          "Хусусий мулк ва уни мерос қилиб олиш ҳуқуқи (Конституциянинг 53-моддаси)."
        ],
        en: [
          "Right to work, free choice of employment and fair conditions of labor (Article 42 of the Constitution).",
          "Right to rest, limitation of working hours and paid leave (Article 45 of the Constitution).",
          "Right to social security in old age, in case of loss of ability to work, loss of breadwinner (Article 46 of the Constitution).",
          "Right to qualified medical care (Article 48 of the Constitution).",
          "Right to education, free general secondary education (Article 50 of the Constitution).",
          "Right to private property and its inheritance (Article 53 of the Constitution)."
        ]
      },
      duties: {
        ru: [
          "Соблюдение Конституции и законов Республики Узбекистан (Статья 59 Конституции).",
          "Уважение прав, свобод, чести и достоинства других людей (Статья 60 Конституции).",
          "Обязанность беречь историческое, духовное и культурное наследие (Статья 61 Конституции).",
          "Обязанность сохранять природную среду (Статья 62 Конституции).",
          "Уплата установленных законом налогов и сборов (Статья 63 Конституции).",
          "Защита Республики Узбекистан — долг каждого гражданина (Статья 64 Конституции)."
        ],
        uz_lat: [
          "O'zbekiston Respublikasi Konstitutsiyasi va qonunlariga rioya qilish (Konstitutsiyaning 59-moddasi).",
          "Boshqa odamlarning huquqlari, erkinliklari, sha'ni va qadr-qimmatini hurmat qilish (Konstitutsiyaning 60-moddasi).",
          "Tarixiy, ma'naviy va madaniy merosni asrab-avaylash majburiyati (Konstitutsiyaning 61-moddasi).",
          "Tabiiy muhitni muhofaza qilish majburiyati (Konstitutsiyaning 62-moddasi).",
          "Qonun bilan belgilangan soliqlar va yig'imlarni to'lash (Konstitutsiyaning 63-moddasi).",
          "O'zbekiston Respublikasini himoya qilish — har bir fuqaroning burchidir (Konstitutsiyaning 64-moddasi)."
        ],
        uz_cyr: [
          "Ўзбекистон Республикаси Конституцияси ва қонунларига риоя қилиш (Конституциянинг 59-моддаси).",
          "Бошқа одамларнинг ҳуқуқлари, эркинликлари, шаъни ва қадр-қимматини ҳурмат қилиш (Конституциянинг 60-моддаси).",
          "Тарихий, маънавий ва маданий меросни асраб-авайлаш мажбурияти (Конституциянинг 61-моддаси).",
          "Табиий муҳитни муҳофаза қилиш мажбурияти (Конституциянинг 62-моддаси).",
          "Қонун билан белгиланган солиқлар ва йиғимларни тўлаш (Конституциянинг 63-моддаси).",
          "Ўзбекистон Республикасини ҳимоя қилиш — ҳар бир фуқаронинг бурчидир (Конституциянинг 64-моддаси)."
        ],
        en: [
          "Compliance with the Constitution and laws of the Republic of Uzbekistan (Article 59 of the Constitution).",
          "Respect for the rights, freedoms, honor and dignity of other people (Article 60 of the Constitution).",
          "Duty to preserve the historical, spiritual and cultural heritage (Article 61 of the Constitution).",
          "Duty to preserve the natural environment (Article 62 of the Constitution).",
          "Payment of taxes and fees established by law (Article 63 of the Constitution).",
          "Defense of the Republic of Uzbekistan is the duty of every citizen (Article 64 of the Constitution)."
        ]
      },
      notes: {
        ru: "Граждане обладают всей полнотой прав и свобод, предусмотренных Конституцией.",
        uz_lat: "Fuqarolar Konstitutsiyada nazarda tutilgan barcha huquq va erkinliklarga ega.",
        uz_cyr: "Фуқаролар Конституцияда назарда тутилган барча ҳуқуқ ва эркинликларга эга.",
        en: "Citizens possess the full range of rights and freedoms provided for by the Constitution."
      }
    },
    {
      id: "foreigners",
      title: {
        ru: "Иностранные граждане и лица без гражданства",
        uz_lat: "Chet el fuqarolari va fuqaroligi bo'lmagan shaxslar",
        uz_cyr: "Чет эл фуқаролари ва фуқаролиги бўлмаган шахслар",
        en: "Foreign Citizens and Stateless Persons"
      },
      rights: {
        ru: [
          "Пользуются правами и свободами в соответствии с нормами международного права и законами РУз (Статья 23 Конституции).",
          "Право на личную неприкосновенность и защиту от произвольного вмешательства в частную жизнь.",
          "Право на обращение в суды и другие государственные органы для защиты своих прав.",
          "Право на свободу передвижения и выбор места жительства (в установленном законом порядке).",
          "Право на труд (при наличии соответствующего разрешения, если иное не предусмотрено международными договорами)."
        ],
        uz_lat: [
          "Xalqaro huquq normalari va O'zbekiston qonunlariga muvofiq huquq va erkinliklardan foydalanadilar (Konstitutsiyaning 23-moddasi).",
          "Shaxsiy daxlsizlik va shaxsiy hayotga asossiz aralashuvdan himoyalanish huquqi.",
          "O'z huquqlarini himoya qilish uchun sudlarga va boshqa davlat organlariga murojaat qilish huquqi.",
          "Harakatlanish erkinligi va yashash joyini tanlash huquqi (qonun bilan belgilangan tartibda).",
          "Mehnat qilish huquqi (tegishli ruxsatnoma mavjud bo'lganda, agar xalqaro shartnomalarda boshqacha qoida nazarda tutilmagan bo'lsa)."
        ],
        uz_cyr: [
          "Халқаро ҳуқуқ нормалари ва Ўзбекистон қонунларига мувофиқ ҳуқуқ ва эркинликлардан фойдаланадилар (Конституциянинг 23-моддаси).",
          "Шахсий дахлсизлик ва шахсий ҳаётга асоссиз аралашувдан ҳимояланиш ҳуқуқи.",
          "Ўз ҳуқуқларини ҳимоя қилиш учун судларга ва бошқа давlat органларига мурожаат қилиш ҳуқуқи.",
          "Ҳаракатланиш эрkinлиги ва яшаш жойини танлаш ҳуқуқи (қонун билан белгиланган тартибда).",
          "Меҳнат қилиш ҳуқуқи (тегишли рухсатнома мавжуд бўлганда, агар халқаро шартномаларда бошқача қоида назарда тутилмаган бўлса)."
        ],
        en: [
          "Enjoy rights and freedoms in accordance with the norms of international law and the laws of the Republic of Uzbekistan (Article 23 of the Constitution).",
          "Right to personal inviolability and protection against arbitrary interference in private life.",
          "Right to appeal to courts and other state bodies to protect their rights.",
          "Right to freedom of movement and choice of place of residence (in the manner prescribed by law).",
          "Right to work (if there is an appropriate permit, unless otherwise provided by international treaties)."
        ]
      },
      duties: {
        ru: [
          "Соблюдение Конституции и законов Республики Узбекистан.",
          "Уважение традиций и обычаев народа Узбекистана.",
          "Уплата налогов и сборов при осуществлении деятельности на территории РУз.",
          "Соблюдение правил пребывания и передвижения на территории страны."
        ],
        uz_lat: [
          "O'zbekiston Respublikasi Konstitutsiyasi va qonunlariga rioya qilish.",
          "O'zbekiston xalqining an'analari va urf-odatlarini hurmat qilish.",
          "O'zbekiston hududida faoliyat yuritishda soliqlar va yig'imlarni to'lash.",
          "Mamlakat hududida bo'lish va harakatlanish qoidalariga rioya qilish."
        ],
        uz_cyr: [
          "Ўзбекистон Республикаси Конституцияси ва қонунларига риоя қилиш.",
          "Ўзбекистон халқининг анъаналари ва урф-одатларини ҳурмат қилиш.",
          "Ўзбекистон ҳудудида фаолият юритишда солиқлар ва йиғимларни тўлаш.",
          "Мамлакат ҳудудида бўлиш ва ҳаракатланиш қоидаларига риоя қилиш."
        ],
        en: [
          "Compliance with the Constitution and laws of the Republic of Uzbekistan.",
          "Respect for the traditions and customs of the people of Uzbekistan.",
          "Payment of taxes and fees when carrying out activities on the territory of the Republic of Uzbekistan.",
          "Compliance with the rules of stay and movement on the territory of the country."
        ]
      },
      notes: {
        ru: "Иностранные граждане и лица без гражданства не могут избирать и быть избранными в государственные органы, а также участвовать в референдумах.",
        uz_lat: "Chet el fuqarolari va fuqaroligi bo'lmagan shaxslar davlat organlariga saylash va saylanish, shuningdek referendumlarda ishtirok etish huquqiga ega emaslar.",
        uz_cyr: "Чет эл фуқаролари ва фуқаролиги бўлмаган шахслар давлат органларига сайлаш ва сайланиш, шунингдек референдумларда иштирок этиш ҳуқуқига эга эмаслар.",
        en: "Foreign citizens and stateless persons cannot elect or be elected to state bodies, nor participate in referendums."
      }
    }
  ],
  general_principles: {
    ru: [
      "Все граждане имеют одинаковые права и свободы и равны перед законом без различия пола, расы, национальности, языка, религии, убеждений, социального происхождения, общественного положения (Статья 19 Конституции).",
      "Осуществление прав и свобод человеком не должно нарушать законных интересов, прав и свобод других лиц, государства и общества (Статья 20 Конституции)."
    ],
    uz_lat: [
      "Barcha fuqarolar bir xil huquq va erkinliklarga ega bo'lib, jinsi, irqi, millati, tili, dini, e'tiqodi, ijtimoiy kelib chiqishi, ijtimoiy mavqeidan qat'i nazar qonun oldida tengdirlar (Konstitutsiyaning 19-moddasi).",
      "Inson o'z huquq va erkinliklarini amalga oshirishi boshqa shaxslarning, davlat va jamiyatning qonuniy manfaatlari, huquqlari va erkinliklariga zarar yetkazmasligi kerak (Konstitutsiyaning 20-moddasi)."
    ],
    uz_cyr: [
      "Барча фуқаролар бир хил ҳуқуқ ва эркинликларга эга бўлиб, жинси, ирқи, миллати, тили, дини, эътиқоди, ижтимоий келиб чиқиши, ижтимоий мавқеидан қатъи назар қонун олдида тенгдирлар (Конституциянинг 19-моддаси).",
      "Инсон ўз ҳуқуқ ва эркинликларини амалга ошириши бошқа шахсларнинг, давлат ва жамиятнинг қонуний манфаатлари, ҳуқуқлари ва эркинликларига зарар етказмаслиги керак (Конституциянинг 20-моддаси)."
    ],
    en: [
      "All citizens shall have equal rights and freedoms and shall be equal before the law without distinction of sex, race, nationality, language, religion, beliefs, social origin, social status (Article 19 of the Constitution).",
      "The exercise of rights and freedoms by a person must not violate the legitimate interests, rights and freedoms of other persons, the state and society (Article 20 of the Constitution)."
    ]
  }
};

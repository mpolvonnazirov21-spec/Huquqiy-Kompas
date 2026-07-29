import { Language } from "../translations";

export interface RightArticle {
  id: string;
  title: string | Record<Language, string>;
  content: string | Record<Language, string>;
  references: string[] | Record<Language, string[]>;
}

export interface RightCategory {
  id: string;
  title: string | Record<Language, string>;
  description: string | Record<Language, string>;
  icon: string;
  articles: RightArticle[];
}

export const RIGHTS_DATA: RightCategory[] = [
  {
    id: "fundamental",
    title: {
      ru: "Основные права",
      uz_lat: "Asosiy huquqlar",
      uz_cyr: "Асосий ҳуқуқлар",
      en: "Fundamental Rights"
    },
    description: {
      ru: "Право на жизнь, свободу и личную неприкосновенность.",
      uz_lat: "Yashash, erkinlik va shaxsiy daxlsizlik huquqi.",
      uz_cyr: "Яшаш, эркинлик ва шахсий дахлсизлик ҳуқуқи.",
      en: "Right to life, liberty and security of person."
    },
    icon: "Shield",
    articles: [
      {
        id: "life",
        title: {
          ru: "Право на жизнь",
          uz_lat: "Yashash huquqi",
          uz_cyr: "Яшаш ҳуқуқи",
          en: "Right to Life"
        },
        content: {
          ru: "Право на жизнь является неотъемлемым правом каждого человека. В Республике Узбекистан смертная казнь отменена.",
          uz_lat: "Yashash huquqi har bir insonning ajralmas huquqidir. O'zbekiston Respublikasida o'lim jazosi bekor qilingan.",
          uz_cyr: "Яшаш ҳуқуқи ҳар бир инсоннинг ажралмас ҳуқуқидир. Ўзбекистон Республикасида ўлим жазоси бекор қилинган.",
          en: "The right to life is an inherent right of every person. In the Republic of Uzbekistan, the death penalty has been abolished."
        },
        references: {
          ru: ["Статья 24 Конституции РУз", "Статья 3 Всеобщей декларации прав человека"],
          uz_lat: ["O'zbekiston Konstitutsiyasi 24-moddasi", "Inson huquqlari umumjahon deklaratsiyasi 3-moddasi"],
          uz_cyr: ["Ўзбекистон Конституцияси 24-моддаси", "Инсон ҳуқуқлари умумжаҳон декларацияси 3-моддаси"],
          en: ["Article 24 of the Constitution of Uzbekistan", "Article 3 of the Universal Declaration of Human Rights"]
        }
      },
      {
        id: "liberty",
        title: {
          ru: "Свобода и личная неприкосновенность",
          uz_lat: "Erkinlik va shaxsiy daxlsizlik",
          uz_cyr: "Эркинлик ва шахсий дахлсизлик",
          en: "Liberty and Security of Person"
        },
        content: {
          ru: "Никто не может быть подвергнут аресту или содержанию под стражей иначе как на основании закона.",
          uz_lat: "Hech kim qonunga asoslanmagan holda hibsga olinishi yoki qamoqda saqlanishi mumkin emas.",
          uz_cyr: "Ҳеч ким қонунга асосланмаган ҳолда ҳибсга олиниши ёки қамоқда сақланиши мумкин эмас.",
          en: "No one shall be subjected to arrest or detention except on such grounds and in accordance with such procedure as are established by law."
        },
        references: {
          ru: ["Статья 25 Конституции РУз", "Статья 9 МПГПП"],
          uz_lat: ["O'zbekiston Konstitutsiyasi 25-moddasi", "FKPHP 9-moddasi"],
          uz_cyr: ["Ўзбекистон Конституцияси 25-моддаси", "ФКПҲП 9-моддаси"],
          en: ["Article 25 of the Constitution of Uzbekistan", "Article 9 of the ICCPR"]
        }
      },
      {
        id: "expression",
        title: {
          ru: "Свобода слова и мнений",
          uz_lat: "So'z va fikr erkinligi",
          uz_cyr: "Сўз ва фикр эркинлиги",
          en: "Freedom of Expression"
        },
        content: {
          ru: "Каждому гарантируется свобода мысли, слова и убеждений. Каждый имеет право искать, получать и распространять любую информацию.",
          uz_lat: "Har kimga fikrlash, so'z va e'tiqod erkinligi kafolatlanadi. Har kim o'zi istagan axborotni izlash, olish va tarqatish huquqiga ega.",
          uz_cyr: "Ҳар кимга фикрлаш, сўз ва эътиқод эркинлиги кафолатланади. Ҳар ким ўзи истаган ахборотни излаш, олиш ва тарқатиш ҳуқуқига эга.",
          en: "Everyone shall be guaranteed freedom of thought, speech and convictions. Everyone shall have the right to seek, receive and disseminate any information."
        },
        references: {
          ru: ["Статья 29 Конституции РУз", "Статья 19 МПГПП"],
          uz_lat: ["O'zbekiston Konstitutsiyasi 29-moddasi", "FKPHP 19-moddasi"],
          uz_cyr: ["Ўзбекистон Конституцияси 29-моддаси", "ФКПҲП 19-моддаси"],
          en: ["Article 29 of the Constitution of Uzbekistan", "Article 19 of the ICCPR"]
        }
      },
      {
        id: "privacy",
        title: {
          ru: "Право на неприкосновенность частной жизни",
          uz_lat: "Shaxsiy hayot daxlsizligi huquqi",
          uz_cyr: "Шахсий ҳаёт дахлсизлиги ҳуқуқи",
          en: "Right to Privacy"
        },
        content: {
          ru: "Каждый имеет право на защиту от посягательств на его честь и достоинство, вмешательства в его частную жизнь, на неприкосновенность его жилища.",
          uz_lat: "Har kim o'z sha'ni va qadr-qimmatiga qilingan tajovuzlardan, shaxsiy hayotiga aralashishdan himoyalanish, turar joyi daxlsizligi huquqiga ega.",
          uz_cyr: "Ҳар ким ўз шаъни ва қадр-қимматига қилинган тажовузлардан, шахсий ҳаётига аралашишдан ҳимояланиш, турар жойи дахлсизлиги ҳуқуқига эга.",
          en: "Everyone shall have the right to protection against encroachments on his honor and dignity, interference in his private life, and shall be guaranteed the inviolability of his home."
        },
        references: {
          ru: ["Статья 27 Конституции РУз", "Статья 17 МПГПП"],
          uz_lat: ["O'zbekiston Konstitutsiyasi 27-moddasi", "FKPHP 17-moddasi"],
          uz_cyr: ["Ўзбекистон Конституцияси 27-моддаси", "ФКПҲП 17-моддаси"],
          en: ["Article 27 of the Constitution of Uzbekistan", "Article 17 of the ICCPR"]
        }
      }
    ]
  },
  {
    id: "labor",
    title: {
      ru: "Трудовые права",
      uz_lat: "Mehnat huquqlari",
      uz_cyr: "Меҳнат ҳуқуқлари",
      en: "Labor Rights"
    },
    description: {
      ru: "Ваши права на рабочем месте, отпуск и справедливую оплату.",
      uz_lat: "Ish joyidagi huquqlaringiz, ta'til va adolatli haq to'lash.",
      uz_cyr: "Иш жойидаги ҳуқуқларингиз, таътил ва адолатли ҳақ тўлаш.",
      en: "Your rights at the workplace, leave and fair pay."
    },
    icon: "Briefcase",
    articles: [
      {
        id: "work",
        title: {
          ru: "Право на труд",
          uz_lat: "Mehnat qilish huquqi",
          uz_cyr: "Меҳнат қилиш ҳуқуқи",
          en: "Right to Work"
        },
        content: {
          ru: "Каждый имеет право на свободный выбор работы, на справедливые условия труда и на защиту от безработицы.",
          uz_lat: "Har kim ishni erkin tanlash, adolatli mehnat sharoitlari va ishsizlikdan himoyalanish huquqiga ega.",
          uz_cyr: "Ҳар ким ишни эркин танлаш, адолатли меҳнат шароитлари ва ишсизликдан ҳимояланиш ҳуquқига эга.",
          en: "Everyone has the right to free choice of employment, to just and favorable conditions of work and to protection against unemployment."
        },
        references: {
          ru: ["Статья 37 Конституции РУз", "Трудовой кодекс РУз"],
          uz_lat: ["O'zbekiston Konstitutsiyasi 37-moddasi", "O'zbekiston Mehnat kodeksi"],
          uz_cyr: ["Ўзбекистон Конституцияси 37-моддаси", "Ўзбекистон Меҳнат кодекси"],
          en: ["Article 37 of the Constitution of Uzbekistan", "Labor Code of Uzbekistan"]
        }
      },
      {
        id: "rest",
        title: {
          ru: "Право на отдых",
          uz_lat: "Dam olish huquqi",
          uz_cyr: "Дам олиш ҳуқуқи",
          en: "Right to Rest"
        },
        content: {
          ru: "Работающие по найму имеют право на отдых. Это обеспечивается установлением продолжительности рабочего времени, еженедельным отдыхом, оплачиваемым ежегодным отпуском.",
          uz_lat: "Yollanib ishlayotganlar dam olish huquqiga ega. Bu ish vaqtining davomiyligini belgilash, har haftalik dam olish kunlari, haq to'lanadigan har yilgi ta'tillar orqali ta'minlanadi.",
          uz_cyr: "Ёлланиб ишлаётганлар дам олиш ҳуқуқига эга. Бу иш вақтининг давомийлигини белгилаш, ҳар ҳафталик дам олиш кунлари, ҳақ тўланадиган ҳар йилги таътиллар орқали таъминланиди.",
          en: "Hired workers shall have the right to rest. This shall be ensured by establishing the length of working hours, weekly rest days, and paid annual leaves."
        },
        references: {
          ru: ["Статья 38 Конституции РУз", "Статья 24 Всеобщей декларации прав человека"],
          uz_lat: ["O'zbekiston Konstitutsiyasi 38-moddasi", "Inson huquqlari umumjahon deklaratsiyasi 24-moddasi"],
          uz_cyr: ["Ўзбекистон Конституцияси 38-моддаси", "Инсон ҳуқуқлари умумжаҳон декларацияси 24-моддаси"],
          en: ["Article 38 of the Constitution of Uzbekistan", "Article 24 of the UDHR"]
        }
      },
      {
        id: "forced_labor",
        title: {
          ru: "Запрет принудительного труда",
          uz_lat: "Majburiy mehnatni taqiqlash",
          uz_cyr: "Мажбурий меҳнатни тақиқлаш",
          en: "Prohibition of Forced Labor"
        },
        content: {
          ru: "Принудительный труд запрещен, кроме случаев исполнения наказания по приговору суда или в иных случаях, предусмотренных законом.",
          uz_lat: "Majburiy mehnat taqiqlanadi, sud hukmi bilan tayinlangan jazoni ijro etish hollari yoki qonunda nazarda tutilgan boshqa hollar bundan mustasno.",
          uz_cyr: "Мажбурий меҳнат тақиқланади, суд ҳукми билан тайинланган жазони ижро этиш ҳоллари ёки қонунда назарда тутилган бошқа ҳоллар бундан мустасно.",
          en: "Forced labor shall be prohibited, except for the execution of a sentence of a court or in other cases provided by law."
        },
        references: {
          ru: ["Статья 37 Конституции РУз", "Конвенция МОТ №29"],
          uz_lat: ["O'zbekiston Konstitutsiyasi 37-moddasi", "XMTning 29-sonli konvensiyasi"],
          uz_cyr: ["Ўзбекистон Конституцияси 37-моддаси", "ХМТнинг 29-сонли конвенцияси"],
          en: ["Article 37 of the Constitution of Uzbekistan", "ILO Convention No. 29"]
        }
      },
      {
        id: "wages",
        title: {
          ru: "Право на своевременную оплату труда",
          uz_lat: "Mehnatga haq to'lash huquqi",
          uz_cyr: "Меҳнатга ҳақ тўлаш ҳуқуқи",
          en: "Right to Timely Wages"
        },
        content: {
          ru: "Работодатель обязан выплачивать работнику заработную плату в сроки, установленные законом или трудовым договором. Задержка выплаты влечет ответственность.",
          uz_lat: "Ish beruvchi xodimga ish haqini qonun yoki mehnat shartnomasida belgilangan muddatlarda to'lashi shart. To'lovni kechiktirish javobgarlikka sabab bo'ladi.",
          uz_cyr: "Иш берувчи ходимга иш ҳақини қонун ёки меҳнат шартномасида белгиланган муддатларда тўлаши шарт. Тўловни кечиктириш жавобгарликка сабаб бўлади.",
          en: "The employer is obliged to pay the employee wages within the time limits established by law or the labor contract. Delay in payment entails liability."
        },
        references: {
          ru: ["Статья 161 Трудового кодекса РУз", "Статья 23 Всеобщей декларации прав человека"],
          uz_lat: ["O'zbekiston Mehnat kodeksi 161-moddasi", "Inson huquqlari umumjahon deklaratsiyasi 23-moddasi"],
          uz_cyr: ["Ўзбекистон Меҳнат кодекси 161-моддаси", "Инсон ҳуқуқлари умумжаҳон декларацияси 23-моддаси"],
          en: ["Article 161 of the Labor Code of Uzbekistan", "Article 23 of the UDHR"]
        }
      },
      {
        id: "safe_conditions",
        title: {
          ru: "Право на безопасные условия труда",
          uz_lat: "Xavfsiz mehnat sharoitlari huquqi",
          uz_cyr: "Хавфсиз меҳнат шароитлари ҳуқуқи",
          en: "Right to Safe Working Conditions"
        },
        content: {
          ru: "Каждый работник имеет право на условия труда, отвечающие требованиям безопасности и гигиены. Работодатель обязан обеспечить охрану труда.",
          uz_lat: "Har bir xodim xavfsizlik va gigiyena talablariga javob beradigan mehnat sharoitlariga ega bo'lish huquqiga ega. Ish beruvchi mehnatni muhofaza qilishni ta'minlashi shart.",
          uz_cyr: "Ҳар бир ходим хавфсизлик ва гигиена талабларига жавоб берадиган меҳнат шароитларига эга бўлиш ҳуқуқига эга. Иш берувчи меҳнатни муҳофаза қилишни таъминлаши шарт.",
          en: "Every employee has the right to working conditions that meet safety and hygiene requirements. The employer is obliged to ensure labor protection."
        },
        references: {
          ru: ["Статья 211 Трудового кодекса РУз", "Закон РУз 'Об охране труда'"],
          uz_lat: ["O'zbekiston Mehnat kodeksi 211-moddasi", "'Mehnatni muhofaza qilish to'g'risida'gi Qonun"],
          uz_cyr: ["Ўзбекистон Меҳнат кодекси 211-моддаси", "'Меҳнатни муҳофаза қилиш тўғрисида'ги Қонун"],
          en: ["Article 211 of the Labor Code of Uzbekistan", "Law of Uzbekistan 'On Labor Protection'"]
        }
      }
    ]
  },
  {
    id: "social",
    title: {
      ru: "Социальная защита",
      uz_lat: "Ijtimoiy himoya",
      uz_cyr: "Ижтимоий ҳимоя",
      en: "Social Protection"
    },
    description: {
      ru: "Пенсии, пособия и медицинская помощь.",
      uz_lat: "Pensiyalar, nafaqalar va tibbiy yordam.",
      uz_cyr: "Пенсиялар, нафақалар ва тиббий ёрдам.",
      en: "Pensions, benefits and medical care."
    },
    icon: "HeartPulse",
    articles: [
      {
        id: "health",
        title: {
          ru: "Право на охрану здоровья",
          uz_lat: "Sog'liqni saqlash huquqi",
          uz_cyr: "Соғлиқни сақлаш ҳуқуқи",
          en: "Right to Health"
        },
        content: {
          ru: "Каждый имеет право на квалифицированное медицинское обслуживание.",
          uz_lat: "Har kim malakali tibbiy xizmatdan foydalanish huquqiga ega.",
          uz_cyr: "Ҳар ким малакали тиббий хизматдан фойдаланиш ҳуқуқига эга.",
          en: "Everyone has the right to qualified medical care."
        },
        references: {
          ru: ["Статья 40 Конституции РУз"],
          uz_lat: ["O'zbekiston Konstitutsiyasi 40-moddasi"],
          uz_cyr: ["Ўзбекистон Конституцияси 40-моддаси"],
          en: ["Article 40 of the Constitution of Uzbekistan"]
        }
      },
      {
        id: "security",
        title: {
          ru: "Право на социальное обеспечение",
          uz_lat: "Ijtimoiy ta'minot huquqi",
          uz_cyr: "Ижтимоий таъминот ҳуқуқи",
          en: "Right to Social Security"
        },
        content: {
          ru: "Каждый имеет право на социальное обеспечение в старости, в случае утраты трудоспособности, а также потери кормильца и в других случаях, установленных законом.",
          uz_lat: "Har kim qariganda, mehnat qobiliyatini yo'qotganda, shuningdek boquvchisidan mahrum bo'lganda va qonunda nazarda tutilgan boshqa hollarda ijtimoiy ta'minot huquqiga ega.",
          uz_cyr: "Ҳар ким қариганда, меҳнат қобилиятини йўқотганда, шунингдек боқувчисидан маҳрум бўлганда ва қонунда назарда тутилган бошқа ҳолларда ижтимоий таъминот ҳуқуқига эга.",
          en: "Everyone shall have the right to social security in old age, in the event of disability and loss of the breadwinner as well as in other cases specified by law."
        },
        references: {
          ru: ["Статья 39 Конституции РУз", "Статья 22 Всеобщей декларации прав человека"],
          uz_lat: ["O'zbekiston Konstitutsiyasi 39-moddasi", "Inson huquqlari umumjahon deklaratsiyasi 22-moddasi"],
          uz_cyr: ["Ўзбекистон Конституцияси 39-моддаси", "Инсон ҳуқуқлари умумжаҳон декларацияси 22-моддаси"],
          en: ["Article 39 of the Constitution of Uzbekistan", "Article 22 of the UDHR"]
        }
      },
      {
        id: "education",
        title: {
          ru: "Право на образование",
          uz_lat: "Bilim olish huquqi",
          uz_cyr: "Билим олиш ҳуқуқи",
          en: "Right to Education"
        },
        content: {
          ru: "Каждый имеет право на образование. Государство гарантирует получение бесплатно общего образования. Школьное дело находится под надзором государства.",
          uz_lat: "Har kim bilim olish huquqiga ega. Bepul umumiy ta'lim olish davlat tomonidan kafolatlanadi. Maktab ishlari davlat nazoratidadir.",
          uz_cyr: "Ҳар ким билим олиш ҳуқуқига эга. Бепул умумий таълим олиш давлат томонидан кафолатланади. Мактаб ишлари давлат назоратидадир.",
          en: "Everyone shall have the right to education. The state shall guarantee free general education. Schooling shall be under state supervision."
        },
        references: {
          ru: ["Статья 41 Конституции РУз", "Статья 13 МПЭСКП"],
          uz_lat: ["O'zbekiston Konstitutsiyasi 41-moddasi", "IIMHP 13-moddasi"],
          uz_cyr: ["Ўзбекистон Конституцияси 41-моддаси", "ИИМҲП 13-моддаси"],
          en: ["Article 41 of the Constitution of Uzbekistan", "Article 13 of the ICESCR"]
        }
      }
    ]
  },
  {
    id: "women",
    title: {
      ru: "Права женщин",
      uz_lat: "Ayollar huquqlari",
      uz_cyr: "Аёллар ҳуқуқлари",
      en: "Women's Rights"
    },
    description: {
      ru: "Равенство прав, защита от дискриминации и насилия.",
      uz_lat: "Huquqlar tengligi, kamsitish va zo'ravonlikdan himoya qilish.",
      uz_cyr: "Ҳуқуқлар тенглиги, камситиш ва зўравонликдан ҳимоя қилиш.",
      en: "Equality of rights, protection from discrimination and violence."
    },
    icon: "Venus",
    articles: [
      {
        id: "equality",
        title: {
          ru: "Равноправие женщин и мужчин",
          uz_lat: "Ayollar va erkaklarning teng huquqliligi",
          uz_cyr: "Аёллар ва эркакларнинг тенг ҳуқуқлилиги",
          en: "Equality of Women and Men"
        },
        content: {
          ru: "Женщины и мужчины имеют равные права. Государство обеспечивает равные права и возможности для женщин и мужчин во всех сферах.",
          uz_lat: "Ayollar va erkaklar teng huquqlarga egadirlar. Davlat xotin-qizlar va erkaklarga barcha sohalarda teng huquq hamda imkoniyatlarni ta'minlaydi.",
          uz_cyr: "Аёллар ва эркаклар тенг ҳуқуқларга эгадирлар. Давлат хотин-қизлар ва эркакларга барча соҳаларда тенг ҳуқуқ ҳамда имкониятларни таъминлайди.",
          en: "Women and men shall have equal rights. The state shall ensure equal rights and opportunities for women and men in all spheres."
        },
        references: {
          ru: ["Статья 46 Конституции РУз", "Конвенция CEDAW"],
          uz_lat: ["O'zbekiston Konstitutsiyasi 46-moddasi", "CEDAW konvensiyasi"],
          uz_cyr: ["Ўзбекистон Конституцияси 46-моддаси", "CEDAW конвенцияси"],
          en: ["Article 46 of the Constitution of Uzbekistan", "CEDAW Convention"]
        }
      },
      {
        id: "protection_violence",
        title: {
          ru: "Защита от насилия",
          uz_lat: "Zo'ravonlikdan himoya qilish",
          uz_cyr: "Зўравонликдан ҳимоя қилиш",
          en: "Protection from Violence"
        },
        content: {
          ru: "Государство принимает меры по предупреждению притеснения и насилия в отношении женщин, а также по защите их прав и законных интересов.",
          uz_lat: "Davlat xotin-qizlarga nisbatan tazyiq va zo'ravonlikning oldini olish, shuningdek ularning huquqlari va qonuniy manfaatlarini himoya qilish choralarini ko'radi.",
          uz_cyr: "Давлат хотин-қизларга нисбатан тазйиқ ва зўравонликнинг олдини олиш, шунингдек уларнинг ҳуқуқлари ва қонуний манфаатларини ҳимоя қилиш чораларини кўради.",
          en: "The state shall take measures to prevent harassment and violence against women, as well as to protect their rights and legal interests."
        },
        references: {
          ru: ["Закон РУз 'О защите женщин от притеснения и насилия'", "Статья 58 Конституции РУз"],
          uz_lat: ["'Xotin-qizlarni tazyiq va zo'ravonlikdan himoya qilish to'g'risida'gi Qonun", "O'zbekiston Konstitutsiyasi 58-moddasi"],
          uz_cyr: ["'Хотин-қизларни тазйиқ ва зўравонликдан ҳимоя қилиш тўғрисида'ги Қонун", "Ўзбекистон Конституцияси 58-моддаси"],
          en: ["Law of Uzbekistan 'On protection of women from harassment and violence'", "Article 58 of the Constitution of Uzbekistan"]
        }
      },
      {
        id: "family_equality",
        title: {
          ru: "Равенство в семейных отношениях",
          uz_lat: "Oila munosabatlarida tenglik",
          uz_cyr: "Оила муносабатларида тенглик",
          en: "Equality in Family Relations"
        },
        content: {
          ru: "Брак основывается на свободном согласии и равноправии сторон. Женщины и мужчины имеют равные права в семейных отношениях и при расторжении брака.",
          uz_lat: "Nikoh tomonlarning ixtiyoriy roziligi va teng huquqliligiga asoslanadi. Ayollar va erkaklar oilaviy munosabatlarda va nikohni bekor qilishda teng huquqlarga ega.",
          uz_cyr: "Никоҳ томонларнинг ихтиёрий розилиги ва тенг ҳуқуқлилигига асосланади. Аёллар ва эркаклар оилавий муносабатларда ва никоҳни бекор қилишда тенг ҳуқуқларга эга.",
          en: "Marriage is based on the free consent and equality of the parties. Women and men have equal rights in family relations and upon dissolution of marriage."
        },
        references: {
          ru: ["Статья 2 Семейного кодекса РУз", "Статья 16 Всеобщей декларации прав человека"],
          uz_lat: ["O'zbekiston Oila kodeksi 2-moddasi", "Inson huquqlari umumjahon deklaratsiyasi 16-moddasi"],
          uz_cyr: ["Ўзбекистон Оила кодекси 2-моддаси", "Инсон ҳуқуқлари умумжаҳон декларацияси 16-моддаси"],
          en: ["Article 2 of the Family Code of Uzbekistan", "Article 16 of the UDHR"]
        }
      },
      {
        id: "property_rights",
        title: {
          ru: "Имущественные права супругов",
          uz_lat: "Er-xotinning mulkiy huquqlari",
          uz_cyr: "Эр-хотиннинг мулкий ҳуқуқлари",
          en: "Property Rights of Spouses"
        },
        content: {
          ru: "Имущество, нажитое супругами во время брака, является их общей совместной собственностью. Супруги имеют равные права владения, пользования и распоряжения этим имуществом.",
          uz_lat: "Er va xotinning nikoh davomida orttirgan mol-mulklari ularning birgalikdagi umumiy mulki hisoblanadi. Er va xotin bu mulkka egalik qilish, undan foydalanish va uni tasarruf etishda teng huquqlarga ega.",
          uz_cyr: "Эр ва хотиннинг никоҳ давомида орттирган мол-мулклари уларнинг биргаликдаги умумий мулки ҳисобланади. Эр ва хотин бу мулкка эгалик қилиш, ундан фойдаланиш ва уни тасарруф этишда тенг ҳуқуқларга эга.",
          en: "Property acquired by spouses during marriage is their joint property. Spouses have equal rights of ownership, use and disposal of this property."
        },
        references: {
          ru: ["Статья 23 Семейного кодекса РУз", "Гражданский кодекс РУз"],
          uz_lat: ["O'zbekiston Oila kodeksi 23-moddasi", "O'zbekiston Fuqarolik kodeksi"],
          uz_cyr: ["Ўзбекистон Оила кодекси 23-моддаси", "Ўзбекистон Фуқаролик кодекси"],
          en: ["Article 23 of the Family Code of Uzbekistan", "Civil Code of Uzbekistan"]
        }
      }
    ]
  }
];

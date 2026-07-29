import { Language } from "../translations";

export interface Scenario {
  id: string;
  title: string | Record<Language, string>;
  description: string | Record<Language, string>;
  outcome: string | Record<Language, string>;
  rightsInvolved: string[] | Record<Language, string[]>;
  legalBasis: string[] | Record<Language, string[]>;
}

export const SCENARIOS_DATA: Scenario[] = [
  {
    id: "1",
    title: {
      ru: "Незаконное увольнение",
      uz_lat: "Noqonuniy ishdan bo'shatish",
      uz_cyr: "Ноқонуний ишдан бўшатиш",
      en: "Unlawful Dismissal"
    },
    description: {
      ru: "Алишер работал в частной компании 3 года. Однажды директор сообщил ему, что он уволен с завтрашнего дня без объяснения причин и выплаты компенсации.",
      uz_lat: "Alisher xususiy kompaniyada 3 yil ishladi. Kunlardan bir kun direktor unga ertadan boshlab hech qanday sababsiz va kompensatsiya to'lovisiz ishdan bo'shatilganini aytdi.",
      uz_cyr: "Алишер хусусий компанияда 3 йил ишлади. Кунлардан бир кун директор унга эртадан бошлаб ҳеч қандай сабабсиз ва компенсация тўловисиз ишдан бўшатилганини айтди.",
      en: "Alisher worked in a private company for 3 years. One day the director informed him that he was fired from tomorrow without explanation and payment of compensation."
    },
    outcome: {
      ru: "Алишер обратился в государственную трудовую инспекцию. Выяснилось, что работодатель нарушил процедуру расторжения трудового договора. Алишера восстановили в должности и выплатили зарплату за время вынужденного прогула.",
      uz_lat: "Alisher davlat mehnat inspeksiyasiga murojaat qildi. Ma'lum bo'lishicha, ish beruvchi mehnat shartnomasini bekor qilish tartibini buzgan. Alisher lavozimiga qayta tiklandi va majburiy progul vaqti uchun ish haqi to'landi.",
      uz_cyr: "Алишер давлат меҳнат инспекциясига мурожаат қилди. Маълум бўлишича, иш берувчи меҳнат шартномасини бекор қилиш тартибини бузган. Алишер лавозимига қайта тикланди ва мажбурий прогул вақти учун иш ҳақи тўланди.",
      en: "Alisher contacted the state labor inspectorate. It turned out that the employer violated the procedure for terminating the employment contract. Alisher was reinstated and paid wages for the time of forced absence."
    },
    rightsInvolved: {
      ru: ["Право на труд", "Право на защиту от незаконного увольнения"],
      uz_lat: ["Mehnat qilish huquqi", "Noqonuniy ishdan bo'shatishdan himoyalanish huquqi"],
      uz_cyr: ["Меҳнат қилиш ҳуқуқи", "Ноқонуний ишдан бўшатишдан ҳимояланиш ҳуқуқи"],
      en: ["Right to work", "Right to protection against unlawful dismissal"]
    },
    legalBasis: {
      ru: ["Статья 37 Конституции РУз", "Трудовой кодекс РУз (Статьи 155-161)"],
      uz_lat: ["O'zbekiston Konstitutsiyasi 37-moddasi", "Mehnat kodeksi (155-161-moddalar)"],
      uz_cyr: ["Ўзбекистон Конституцияси 37-моддаси", "Меҳнат кодекси (155-161-моддалар)"],
      en: ["Article 37 of the Constitution of Uzbekistan", "Labor Code (Articles 155-161)"]
    }
  },
  {
    id: "2",
    title: {
      ru: "Отказ в медицинской помощи",
      uz_lat: "Tibbiy yordam ko'rsatishni rad etish",
      uz_cyr: "Тиббий ёрдам кўрсатишни рад этиш",
      en: "Refusal of Medical Care"
    },
    description: {
      ru: "Пожилой женщине в сельской местности отказали в приеме в районной поликлинике, сославшись на отсутствие мест и нужного оборудования.",
      uz_lat: "Qishloq joyidagi keksa ayolga tuman poliklinikasida joy va kerakli uskunalar yo'qligini ro'kach qilib, qabul qilishni rad etishdi.",
      uz_cyr: "Қишлоқ жойидаги кекса аёлга туман поликлиникасида жой ва керакли ускуналар йўқлигини рўкач қилиб, қабул қилишни рад этишди.",
      en: "An elderly woman in a rural area was refused admission to a district clinic, citing a lack of space and necessary equipment."
    },
    outcome: {
      ru: "Родственники подали жалобу в Министерство здравоохранения. Было установлено нарушение конституционного права на медицинскую помощь. Пациентку госпитализировали в областной центр за счет бюджета.",
      uz_lat: "Qarindoshlar Sog'liqni saqlash vazirligiga shikoyat qilishdi. Tibbiy yordam olish bo'yicha konstitutsiyaviy huquq buzilganligi aniqlandi. Bemor budjet hisobidan viloyat markaziga yotqizildi.",
      uz_cyr: "Қариндошлар Соғлиқни сақлаш вазирлигига шикоят қилишди. Тиббий ёрдам олиш бўйича конституциявий ҳуқуқ бузилганлиги аниқланди. Бемор бюджет ҳисобидан вилоят марказига ётқизилди.",
      en: "Relatives filed a complaint with the Ministry of Health. A violation of the constitutional right to medical care was established. The patient was hospitalized in the regional center at the expense of the budget."
    },
    rightsInvolved: {
      ru: ["Право на охрану здоровья", "Право на квалифицированное медицинское обслуживание"],
      uz_lat: ["Sog'liqni saqlash huquqi", "Malakali tibbiy xizmat olish huquqi"],
      uz_cyr: ["Соғлиқни сақлаш ҳуқуқи", "Малакали тиббий хизмат олиш ҳуқуқи"],
      en: ["Right to health protection", "Right to qualified medical care"]
    },
    legalBasis: {
      ru: ["Статья 40 Конституции РУз", "Закон РУз 'Об охране здоровья граждан'"],
      uz_lat: ["O'zbekiston Konstitutsiyasi 40-moddasi", "'Fuqarolar sog'lig'ini saqlash to'g'risida'gi Qonun"],
      uz_cyr: ["Ўзбекистон Конституцияси 40-моддаси", "'Фуқаролар соғлиғини сақлаш тўғрисида'ги Қонун"],
      en: ["Article 40 of the Constitution of Uzbekistan", "Law 'On health protection of citizens'"]
    }
  },
  {
    id: "3",
    title: {
      ru: "Доступ к информации",
      uz_lat: "Axborotdan foydalanish",
      uz_cyr: "Ахборотдан фойдаланиш",
      en: "Access to Information"
    },
    description: {
      ru: "Журналист запросил данные о бюджете хокимията на благоустройство парка, но получил отказ без законных оснований.",
      uz_lat: "Jurnalist hokimiyatning bog'ni obodonlashtirish budjeti haqidagi ma'lumotlarni so'radi, lekin qonuniy asoslarsiz rad javobini oldi.",
      uz_cyr: "Журналист ҳокимиятнинг боғни ободонлаштириш бюджети ҳақидаги маълумотларни сўради, лекин қонуний асосларсиз рад жавобини олди.",
      en: "A journalist requested data on the khokimiyat's budget for the improvement of the park, but was refused without legal grounds."
    },
    outcome: {
      ru: "Суд обязал хокимият предоставить информацию, так как деятельность государственных органов должна быть прозрачной.",
      uz_lat: "Sud hokimiyatga ma'lumot berish majburiyatini yukladi, chunki davlat organlarining faoliyati shaffof bo'lishi kerak.",
      uz_cyr: "Суд ҳокимиятга маълумот бериш мажбуриятини юклади, чунки давлат органларининг фаолияти шаффоф бўлиши керак.",
      en: "The court ordered the khokimiyat to provide information, as the activities of state bodies must be transparent."
    },
    rightsInvolved: {
      ru: ["Право на поиск и получение информации"],
      uz_lat: ["Axborot izlash va olish huquqi"],
      uz_cyr: ["Ахборот излаш ва олиш ҳуқуқи"],
      en: ["Right to seek and receive information"]
    },
    legalBasis: {
      ru: ["Статья 30 Конституции РУз", "Закон 'Об открытости деятельности органов государственной власти и управления'"],
      uz_lat: ["O'zbekiston Konstitutsiyasi 30-moddasi", "'Davlat hokimiyati va boshqaruvi organlari faoliyatining ochiqligi to'g'risida'gi Qonun"],
      uz_cyr: ["Ўзбекистон Конституцияси 30-моддаси", "'Давлат ҳокимияти ва бошқаруви органлари фаолиятининг очиқлиги тўғрисида'ги Қонун"],
      en: ["Article 30 of the Constitution of Uzbekistan", "Law 'On openness of activities of state authorities and administration'"]
    }
  }
];

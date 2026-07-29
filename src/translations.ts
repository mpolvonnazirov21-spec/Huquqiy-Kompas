export type Language = 'uz_lat' | 'uz_cyr' | 'ru' | 'en';

export interface Translations {
  appName: string;
  home: string;
  socEconRights: string;
  examples: string;
  forum: string;
  quizzes: string;
  consultant: string;
  about: string;
  searchPlaceholder: string;
  startQuiz: string;
  nextQuestion: string;
  showResult: string;
  quizCompleted: string;
  yourScore: string;
  backToList: string;
  explanation: string;
  question: string;
  of: string;
  mission: string;
  howToInstall: string;
  androidInstall: string;
  iosInstall: string;
  allRightsReserved: string;
  legalConsultant: string;
  askQuestion: string;
  typing: string;
  expertMode: string;
  createTopic: string;
  topicTitle: string;
  topicContent: string;
  postTopic: string;
  comments: string;
  addComment: string;
  postComment: string;
  expert: string;
  categories: string;
  scenarios: string;
  back: string;
  readMore: string;
  situation: string;
  outcome: string;
  rightsInvolved: string;
  legalBasis: string;
  generalPrinciples: string;
  rightsAndFreedoms: string;
  duties: string;
  normativeActs: string;
  online: string;
  questionsCount: string;
  lawyersSection: string;
  legalLiterature: string;
  womensRights: string;
  uzbLiterature: string;
  intlLiterature: string;
  femidaName: string;
  femidaConsultant: string;
  voiceInput: string;
  sttLangUz: string;
  sttLangRu: string;
  sttLangEn: string;
  sttError: string;
  sttNoSupport: string;
  uploadFile: string;
  fileTooLarge: string;
  unsupportedFormat: string;
  processingFile: string;
  speak: string;
  stop: string;
  pause: string;
  resume: string;
  speechRate: string;
  imageReady: string;
  imageLabel: string;
  searchResults: string;
  noResults: string;
  login: string;
  register: string;
  username: string;
  password: string;
  logout: string;
  authError: string;
  welcomeBack: string;
  noAccount: string;
  haveAccount: string;
}

export const translations: Record<Language, Translations> = {
  ru: {
    appName: "Huquqiy Kompas",
    home: "Главная",
    socEconRights: "Соц-эк права",
    examples: "Примеры",
    forum: "Форум",
    quizzes: "Тесты",
    consultant: "Консультант",
    about: "О проекте",
    searchPlaceholder: "Поиск прав и законов...",
    startQuiz: "Начать тест",
    nextQuestion: "Следующий вопрос",
    showResult: "Показать результат",
    quizCompleted: "Тест завершен!",
    yourScore: "Ваш результат",
    backToList: "Вернуться к списку",
    explanation: "Объяснение",
    question: "Вопрос",
    of: "из",
    mission: "Миссия Huquqiy Kompas — повышение правовой грамотности населения Республики Узбекистан.",
    howToInstall: "Как установить приложение:",
    androidInstall: "Android: Нажмите на три точки в браузере и выберите «Установить приложение».",
    iosInstall: "iOS (iPhone): Нажмите кнопку «Поделиться» и выберите «На экран „Домой“».",
    allRightsReserved: "Все права защищены.",
    legalConsultant: "Юридический консультант",
    askQuestion: "Задайте свой вопрос...",
    typing: "Печатает...",
    expertMode: "Режим эксперта",
    createTopic: "Создать новую тему",
    topicTitle: "Заголовок темы",
    topicContent: "Содержание темы",
    postTopic: "Опубликовать тему",
    comments: "Комментарии",
    addComment: "Добавить комментарий...",
    postComment: "Отправить",
    expert: "Эксперт",
    categories: "Категории прав",
    scenarios: "Правовые сценарии",
    back: "Назад",
    readMore: "Читать далее",
    situation: "Ситуация",
    outcome: "Решение и исход",
    rightsInvolved: "Затронутые права",
    legalBasis: "Правовая база",
    generalPrinciples: "Общие принципы",
    rightsAndFreedoms: "Права и свободы",
    duties: "Обязанности",
    normativeActs: "Нормативные акты",
    online: "Онлайн",
    questionsCount: "вопросов",
    lawyersSection: "Для юристов",
    legalLiterature: "Юридическая литература",
    womensRights: "Права женщин",
    uzbLiterature: "Литература Узбекистана",
    intlLiterature: "Международная литература",
    femidaName: "Фемида",
    femidaConsultant: "ИИ консультант Фемида",
    voiceInput: "Голосовой ввод",
    sttLangUz: "Узбекский",
    sttLangRu: "Русский",
    sttLangEn: "Английский",
    sttError: "Ошибка распознавания речи",
    sttNoSupport: "Ваш браузер не поддерживает распознавание речи.",
    uploadFile: "Загрузить документ (.pdf, .docx)",
    fileTooLarge: "Файл слишком большой",
    unsupportedFormat: "Неподдерживаемый формат",
    processingFile: "Обработка файла...",
    speak: "Озвучить",
    stop: "Остановить",
    pause: "Пауза",
    resume: "Продолжить",
    speechRate: "Скорость речи",
    imageReady: "Изображение готово к анализу",
    imageLabel: "Изображение",
    searchResults: "Результаты поиска",
    noResults: "Ничего не найдено",
    login: "Вход",
    register: "Регистрация",
    username: "Имя пользователя",
    password: "Пароль",
    logout: "Выйти",
    authError: "Ошибка авторизации",
    welcomeBack: "С возвращением",
    noAccount: "Нет аккаунта? Зарегистрируйтесь",
    haveAccount: "Уже есть аккаунт? Войдите",
  },
  en: {
    appName: "Huquqiy Kompas",
    home: "Home",
    socEconRights: "Soc-Econ Rights",
    examples: "Examples",
    forum: "Forum",
    quizzes: "Quizzes",
    consultant: "Consultant",
    about: "About",
    searchPlaceholder: "Search rights and laws...",
    startQuiz: "Start Quiz",
    nextQuestion: "Next Question",
    showResult: "Show Result",
    quizCompleted: "Quiz Completed!",
    yourScore: "Your score",
    backToList: "Back to list",
    explanation: "Explanation",
    question: "Question",
    of: "of",
    mission: "The mission of Huquqiy Kompas is to increase the legal literacy of the population of the Republic of Uzbekistan.",
    howToInstall: "How to install the app:",
    androidInstall: "Android: Click on the three dots in the browser and select 'Install app'.",
    iosInstall: "iOS (iPhone): Click the 'Share' button and select 'Add to Home Screen'.",
    allRightsReserved: "All rights reserved.",
    legalConsultant: "Legal Consultant",
    askQuestion: "Ask your question...",
    typing: "Typing...",
    expertMode: "Expert Mode",
    createTopic: "Create new topic",
    topicTitle: "Topic Title",
    topicContent: "Topic Content",
    postTopic: "Post Topic",
    comments: "Comments",
    addComment: "Add a comment...",
    postComment: "Send",
    expert: "Expert",
    categories: "Rights Categories",
    scenarios: "Legal Scenarios",
    back: "Back",
    readMore: "Read more",
    situation: "Situation",
    outcome: "Outcome",
    rightsInvolved: "Rights Involved",
    legalBasis: "Legal Basis",
    generalPrinciples: "General Principles",
    rightsAndFreedoms: "Rights and Freedoms",
    duties: "Duties",
    normativeActs: "Normative Acts",
    online: "Online",
    questionsCount: "questions",
    lawyersSection: "For Lawyers",
    legalLiterature: "Legal Literature",
    womensRights: "Women's Rights",
    uzbLiterature: "Uzbekistan Literature",
    intlLiterature: "International Literature",
    femidaName: "Femida",
    femidaConsultant: "AI Consultant Femida",
    voiceInput: "Voice Input",
    sttLangUz: "Uzbek",
    sttLangRu: "Russian",
    sttLangEn: "English",
    sttError: "Speech recognition error",
    sttNoSupport: "Your browser does not support speech recognition.",
    uploadFile: "Upload document (.pdf, .docx)",
    fileTooLarge: "File too large",
    unsupportedFormat: "Unsupported format",
    processingFile: "Processing file...",
    speak: "Speak",
    stop: "Stop",
    pause: "Pause",
    resume: "Resume",
    speechRate: "Speech Rate",
    imageReady: "Image ready for analysis",
    imageLabel: "Image",
    searchResults: "Search Results",
    noResults: "No results found",
    login: "Login",
    register: "Register",
    username: "Username",
    password: "Password",
    logout: "Logout",
    authError: "Authentication error",
    welcomeBack: "Welcome back",
    noAccount: "Don't have an account? Register",
    haveAccount: "Already have an account? Login",
  },
  uz_lat: {
    appName: "Huquqiy Kompas",
    home: "Bosh sahifa",
    socEconRights: "Ijt-iqt huquqlar",
    examples: "Misollar",
    forum: "Forum",
    quizzes: "Testlar",
    consultant: "Konsultant",
    about: "Loyiha haqida",
    searchPlaceholder: "Huquq va qonunlarni izlash...",
    startQuiz: "Testni boshlash",
    nextQuestion: "Keyingi savol",
    showResult: "Natijani ko'rsatish",
    quizCompleted: "Test yakunlandi!",
    yourScore: "Sizning natijangiz",
    backToList: "Ro'yxatga qaytish",
    explanation: "Tushuntirish",
    question: "Savol",
    of: "dan",
    mission: "Huquqiy Kompas missiyasi — O'zbekiston Respublikasi aholisining huquqiy savodxonligini oshirish.",
    howToInstall: "Ilovani qanday o'rnatish kerak:",
    androidInstall: "Android: Brauzerda uchta nuqtani bosing va 'Ilovani o'rnatish' ni tanlang.",
    iosInstall: "iOS (iPhone): 'Ulashish' tugmasini bosing va 'Asosiy ekranga qo'shish' ni tanlang.",
    allRightsReserved: "Barcha huquqlar himoyalangan.",
    legalConsultant: "Yuridik konsultant",
    askQuestion: "Savolingizni bering...",
    typing: "Yozmoqda...",
    expertMode: "Ekspert rejimi",
    createTopic: "Yangi mavzu yaratish",
    topicTitle: "Mavzu sarlavhasi",
    topicContent: "Mavzu mazmuni",
    postTopic: "Mavzuni chop etish",
    comments: "Izohlar",
    addComment: "Izoh qo'shish...",
    postComment: "Yuborish",
    expert: "Ekspert",
    categories: "Huquq toifalari",
    scenarios: "Huquqiy ssenariylar",
    back: "Orqaga",
    readMore: "Batafsil",
    situation: "Vaziyat",
    outcome: "Natija",
    rightsInvolved: "Daxldor huquqlar",
    legalBasis: "Huquqiy asos",
    generalPrinciples: "Umumiy tamoyillar",
    rightsAndFreedoms: "Huquq va erkinliklar",
    duties: "Majburiyatlar",
    normativeActs: "Normativ hujjatlar",
    online: "Onlayn",
    questionsCount: "savollar",
    lawyersSection: "Yuristlar uchun",
    legalLiterature: "Yuridik adabiyotlar",
    womensRights: "Ayollar huquqlari",
    uzbLiterature: "O'zbekiston adabiyoti",
    intlLiterature: "Xalqaro adabiyot",
    femidaName: "Femida",
    femidaConsultant: "Femida AI konsultanti",
    voiceInput: "Ovozli kiritish",
    sttLangUz: "O'zbekcha",
    sttLangRu: "Ruscha",
    sttLangEn: "Inglizcha",
    sttError: "Ovozni aniqlashda xatolik",
    sttNoSupport: "Brauzeringiz ovozni aniqlashni qo'llab-quvvatlamaydi.",
    uploadFile: "Hujjat yuklash (.pdf, .docx)",
    fileTooLarge: "Fayl juda katta",
    unsupportedFormat: "Qo'llab-quvvatlanmaydigan format",
    processingFile: "Fayl ishlanmoqda...",
    speak: "Ovoz berish",
    stop: "To'xtatish",
    pause: "Pauza",
    resume: "Davom ettirish",
    speechRate: "Nutq tezligi",
    imageReady: "Tasvir tahlilga tayyor",
    imageLabel: "Tasvir",
    searchResults: "Qidiruv natijalari",
    noResults: "Hech narsa topilmadi",
    login: "Kirish",
    register: "Ro'yxatdan o'tish",
    username: "Foydalanuvchi nomi",
    password: "Parol",
    logout: "Chiqish",
    authError: "Avtorizatsiya xatosi",
    welcomeBack: "Xush kelibsiz",
    noAccount: "Akkauntingiz yo'qmi? Ro'yxatdan o'ting",
    haveAccount: "Akkauntingiz bormi? Kiring",
  },
  uz_cyr: {
    appName: "Ҳуқуқий Компас",
    home: "Бош саҳифа",
    socEconRights: "Ижт-иқт ҳуқуқлар",
    examples: "Мисоллар",
    forum: "Форум",
    quizzes: "Тестлар",
    consultant: "Консультант",
    about: "Лойиҳа ҳақида",
    searchPlaceholder: "Ҳуқуқ ва қонунларни излаш...",
    startQuiz: "Тестни бошлаш",
    nextQuestion: "Кейинги савол",
    showResult: "Натижани кўрсатиш",
    quizCompleted: "Тест якунланди!",
    yourScore: "Сизнинг натижангиз",
    backToList: "Рўйхатга қайтиш",
    explanation: "Тушунтириш",
    question: "Савол",
    of: "дан",
    mission: "Ҳуқуқий Компас миссияси — Ўзбекистон Республикаси аҳолисининг ҳуқуқий саводхонлигини ошириш.",
    howToInstall: "Иловани қандай ўрнатиш керак:",
    androidInstall: "Android: Браузерда учта нуқтани босинг ва 'Иловани ўрнатиш' ни танланг.",
    iosInstall: "iOS (iPhone): 'Улашиш' тугмасини босинг ва 'Асосий экранга қўшиш' ни танланг.",
    allRightsReserved: "Барча ҳуқуқлар ҳимояланган.",
    legalConsultant: "Юридик консультант",
    askQuestion: "Саволингизни беринг...",
    typing: "Ёзмоқда...",
    expertMode: "Эксперт режими",
    createTopic: "Янги мавзу яратиш",
    topicTitle: "Мавзу сарлавҳаси",
    topicContent: "Мавзу мазмуни",
    postTopic: "Мавзуни чоп этиш",
    comments: "Изоҳлар",
    addComment: "Изоҳ қўшиш...",
    postComment: "Юбориш",
    expert: "Эксперт",
    categories: "Ҳуқуқ тоифалари",
    scenarios: "Ҳуқуқий сценарийлар",
    back: "Орқага",
    readMore: "Батафсил",
    situation: "Вазият",
    outcome: "Натижа",
    rightsInvolved: "Дахлдор ҳуқуқлар",
    legalBasis: "Ҳуқуқий асос",
    generalPrinciples: "Умумий тамойиллар",
    rightsAndFreedoms: "Ҳуқуқ ва эркинликлар",
    duties: "Мажбуриятлар",
    normativeActs: "Норматив ҳужжатлар",
    online: "Онлайн",
    questionsCount: "саволлар",
    lawyersSection: "Юристлар учун",
    legalLiterature: "Юридик адабиётлар",
    womensRights: "Аёллар ҳуқуқлари",
    uzbLiterature: "Ўзбекистон адабиёти",
    intlLiterature: "Халқаро адабиёт",
    femidaName: "Фемида",
    femidaConsultant: "Фемида ИИ консультанти",
    voiceInput: "Овозли киритиш",
    sttLangUz: "Ўзбекча",
    sttLangRu: "Русча",
    sttLangEn: "Инглизча",
    sttError: "Овозни аниқлашда хатолик",
    sttNoSupport: "Браузерингиз овозни аниқлашни қўллаб-қувватламайди.",
    uploadFile: "Ҳужжат юклаш (.pdf, .docx)",
    fileTooLarge: "Файл жуда катта",
    unsupportedFormat: "Қўллаб-қувватланмайдиган формат",
    processingFile: "Файл ишланмоқда...",
    speak: "Овоз бериш",
    stop: "Тўхтатиш",
    pause: "Пауза",
    resume: "Давом эттириш",
    speechRate: "Нутқ тезлиги",
    imageReady: "Тасвир таҳлилга тайёр",
    imageLabel: "Тасвир",
    searchResults: "Қидирув натижалари",
    noResults: "Ҳеч нарса топилмади",
    login: "Кириш",
    register: "Рўйхатдан ўтиш",
    username: "Фойдаланувчи номи",
    password: "Парол",
    logout: "Чиқиш",
    authError: "Авторизация хатоси",
    welcomeBack: "Хуш келибсиз",
    noAccount: "Аккаунтингиз йўқми? Рўйхатдан ўтинг",
    haveAccount: "Аккаунтингиз борми? Киринг",
  }
};

// КОНТАКТЫ: измените адреса только здесь — все кнопки и ссылки обновятся автоматически.
const TELEGRAM_URL = 'https://t.me/BRATSK_WIG';
const CONTACT_EMAIL = 'sergey-6333@yandex.ru';

const translations = {
  ru: {
    meta: {
      title: 'СК-3 (Скат-3) — предзаказ экраноплана у разработчика',
      description: 'Предзаказ экраноплана-амфибии Скат-3 (СК-3) у разработчика. Изготовление 12 месяцев, облёт и 20 часов обучения включены.',
      keywords: 'СК-3, Скат-3, экраноплан, экраноплан-амфибия, купить экраноплан, предзаказ Скат-3, Братск, Иркутск',
      ogTitle: 'СК-3 — предзаказ экраноплана у разработчика',
      ogDescription: 'Собственный экраноплан за 12 месяцев. Облёт и 20 часов обучения включены. Обсудите комплектацию напрямую с разработчиком.',
      ogLocale: 'ru_RU',
      siteName: 'СКАТ-3 · Экраноплан.РФ',
      imageAlt: 'Экраноплан СК-3 в полёте над водой',
      twitterTitle: 'СК-3 — предзаказ экраноплана у разработчика',
      twitterDescription: 'Изготовление за 12 месяцев. Облёт и 20 часов обучения включены.',
      emailSubject: 'Предзаказ экраноплана СК-3',
      emailBody: 'Здравствуйте! Интересует экраноплан СК-3. Хочу обсудить предзаказ, комплектацию и условия изготовления.',
      schemaName: 'Экраноплан-амфибия СК-3 (Скат-3)',
      schemaDescription: 'Экраноплан-амфибия с изготовлением под заказ, облётом и 20 часами обучения.',
      schemaBrand: 'Скат',
      schemaOffer: 'Минимальная комплектация. Условия и состав фиксируются в договоре.'
    },
    a11y: { skip: 'Перейти к содержанию' },
    brand: { home: 'Скат-3 — к началу страницы', name: 'СКАТ-3', domain: 'ЭКРАНОПЛАН.РФ' },
    nav: { label: 'Основная навигация', model: 'Модель', order: 'Предзаказ', training: 'Обучение', presentation: 'Презентация', contacts: 'Контакты' },
    language: { label: 'Выбор языка' },
    actions: { order: 'Заказать', telegram: 'Написать в Telegram', email: 'Написать на почту', quickLabel: 'Быстрые действия' },
    hero: {
      kicker: 'Экраноплан-амфибия · машина для тех мест, где нет дорог', name: 'СКАТ', lead: 'Над водой.<br>К новым маршрутам.',
      description: 'Собственный экраноплан с обучением у разработчиков. Изготовление под заказ в Братске, облёт и понятные этапы передачи.',
      presentation: 'Смотреть презентацию', assurance: 'Сначала консультация и техническое согласование. Оплата — только по договору.',
      prototype: 'Лётный образец', location: 'Братск · 2026', factsLabel: 'Ключевые условия',
      zoom: 'Увеличить первое фото', zoomLabel: 'Увеличить', galleryTitle: 'Экраноплан СК-3 в полёте над водой',
      fact1: 'месяцев<br>изготовление', fact2: 'часов обучения<br>включено', fact3: 'предзаказ<br>по договору'
    },
    images: {
      hero: 'Белый экраноплан СК-3 летит над водой на фоне голубого неба',
      flight: 'Экраноплан СК-3 летит над водой на фоне осеннего Братска',
      cockpit: 'Приборная панель и органы управления в кабине экраноплана СК-3'
    },
    model: {
      kicker: 'Не концепт. Лётный образец.', title: 'Скат-3 доставит вас<br>в 3 раза быстрее',
      description: 'Скат-3 объединяет корпус-лодку, крыло и конвертированный автомобильный двигатель. Движется по воде, глиссирует и переходит в экранный режим — над поверхностью на малой высоте.',
      speedUnit: 'км/ч', speed: 'Скорость в экранном режиме', heightUnit: 'м', height: 'Высота над поверхностью',
      payloadUnit: 'кг', payload: 'Полезная нагрузка', peopleUnit: 'чел.', people: 'Пилот и до пяти пассажиров',
      sourceNote: 'Опубликованные характеристики семейства «Скат». Параметры заказываемой конфигурации и допустимые режимы эксплуатации фиксируются в техническом задании и договоре.',
      sourceLink: 'Источник: Экраноплан.РФ'
    },
    presentation: {
      photoCredit: 'Фото: ТРК «Братск» · 30.09.2026', kicker: 'Публичная презентация', date: '20 · 10 · 2026',
      title: 'В Иркутске', description: 'Спуск на воду в Братске · презентация в Иркутске.',
      report: 'Репортаж из Иркутска', video: 'Видео презентации', launch: 'Первый спуск на воду'
    },
    order: {
      kicker: 'Предзаказ на изготовление', title: 'Прозрачно на каждом этапе.',
      step1Title: 'Обсуждаем задачу', step1Text: 'Вы пишете нам в Telegram или на электронную почту. Согласуем комплектацию, условия эксплуатации и техническое задание.', step1Meta: 'Без оплаты',
      step2Title: 'Заключаем договор', step2Text: 'Фиксируем стоимость, комплектацию и график. После подписания вносится предзаказ — 50% стоимости.', step2Meta: 'Предзаказ · 50%',
      step3Title: 'Изготавливаем и облётываем', step3Text: 'Срок изготовления — один год. В это же время приглашаем вас на обучение: 20 часов включены в стоимость.', step3Meta: '12 месяцев + обучение',
      step4Title: 'Передаём «Скат-3»', step4Text: 'Перед подписанием акта приёма-передачи вы вносите окончательный платёж и принимаете готовый аппарат.', step4Meta: 'Оставшиеся 50%',
      program: 'Изготовление, облёт и 20 часов обучения — единая программа подготовки к передаче.'
    },
    training: {
      hours: 'часов<br>с инструктором', photoCredit: 'Кабина «Скат-3» · сентябрь 2026',
      kicker: 'Не просто аппарат — готовность управлять', title: 'Обучение уже<br>включено.',
      lead: 'Пока ваш экраноплан строится и проходит облёт, вы осваиваете его с разработчиками.',
      item1: '<strong>Конструкция и подготовка</strong> — системы аппарата, проверка перед выходом, оценка водной поверхности.',
      item2: '<strong>Практика управления</strong> — движение по воде, разгон, глиссирование, взлёт и посадка.',
      item3: '<strong>Безопасность</strong> — метеоусловия, маршрут и отработка нештатных ситуаций.',
      note: 'Программа, формат и документ по итогам обучения согласуются до подписания договора. Обучение не заменяет обязательные разрешения на эксплуатацию.'
    },
    gallery: {
      kicker: 'Реальные кадры · 2026', title: 'Ближе к «Скату-3»', description: 'От подготовки на берегу до движения по воде. Нажмите на фотографию, чтобы рассмотреть детали.',
      open0: 'Открыть фото: транспортировка за автомобилем', alt0: 'Экраноплан СК-3 на прицепе за белым автомобилем у воды', tag0: 'Мобильность', title0: 'Транспортировка за автомобилем',
      open1: 'Открыть фото: облёт и ходовые испытания', alt1: 'Неокрашенный экраноплан Скат-3 у воды во время облёта и ходовых испытаний', tag1: 'Облёт и испытания', title1: 'Облёт и ходовые испытания',
      open2: 'Открыть фото: конструкторы', alt2: 'Конструкторы Владимир и Сергей Седых в студии радио', tag2: 'Конструкторы', title2: 'Братья Владимир и Сергей Седых',
      open3: 'Открыть фото: спуск на воду', alt3: 'Экраноплан СК-3 во время спуска на воду',
      open4: 'Открыть фото: испытание зимнего экраноплана Скат-3', alt4: 'Испытание зимнего экраноплана Скат-3',
      close: 'Закрыть фотографию', prev: 'Предыдущая фотография', next: 'Следующая фотография'
    },
    faq: {
      kicker: 'Перед обращением', title: 'Коротко о важном',
      intro: 'Любой вопрос можно обсудить напрямую с Сергеем Седых в Telegram или по почте — без менеджеров-посредников.',
      q1: 'Что входит в стоимость?', a1: 'Минимальная комплектация экраноплана, его изготовление и облёт, а также 20 часов обучения. Точный состав оборудования и условия передачи указываются в договоре.',
      q2: 'Когда нужно внести второй платёж?', a2: 'Оставшиеся 50 % вносятся после изготовления и облёта, перед подписанием акта приёма-передачи.',
      q3: 'Можно ли сначала увидеть аппарат?', a3: 'Да, визит согласуется с разработчиком в Telegram или по почте. Формат визита и доступность демонстрации зависят от производственного и лётного графика.',
      q4: 'Можно ли сразу использовать аппарат коммерчески?', a4: 'Сценарий эксплуатации нужно согласовать отдельно. Регистрация, допуски, права экипажа и коммерческие перевозки зависят от конфигурации и требований законодательства.'
    },
    contact: {
      kicker: 'Следующий шаг', title: 'Обсудим ваш<br>«Скат-3»?',
      description: 'Напишите нам в группу в Telegram или на электронную почту. Обсудим ваши задачи, комплектацию и дальнейшие шаги предзаказа.',
      developerLabel: 'Разработчик', developerName: 'Седых Сергей Романович', legalName: 'ИП Седых С. Р.',
      telegramLabel: 'Telegram · можно списаться с нами', telegramName: 'Крылья Ангары · @BRATSK_WIG', emailLabel: 'Электронная почта'
    },
    social: {
      kicker: 'Telegram · новости и связь', title: '«Крылья Ангары»:<br>на связи в Telegram',
      text: 'В нашем Telegram-канале можно списаться с командой, следить за разработкой, испытаниями экранопланов и новыми полётами.',
      qrAria: 'Открыть Telegram-канал Крылья Ангары', qrAlt: 'QR-код Telegram-канала Крылья Ангары, @BRATSK_WIG', qrCaption: '@BRATSK_WIG · наведите камеру'
    },
    footer: {
      navLabel: 'Навигация в подвале', terms: 'Условия', top: 'Наверх', copyright: '© 2026 ИП Седых С. Р.',
      disclaimer: 'Информация на сайте не является публичной офертой. Комплектация, стоимость, сроки и допустимые режимы эксплуатации фиксируются в договоре.'
    },
    dialog: {
      close: 'Закрыть окно заказа', kicker: 'Предзаказ · Скат-3', title: 'Заказать «Скат-3»',
      description: 'Выберите удобный способ связи. Напишите нам в Telegram или отправьте письмо — обсудим комплектацию и условия предзаказа.',
      note: 'Сайт не отправляет данные на сервер. Сообщение вы создаёте и отправляете самостоятельно в выбранном приложении.'
    }
  },
  en: {
    meta: {
      title: 'SKAT-3 — pre-order a ground-effect craft from the developer',
      description: 'Pre-order the amphibious SKAT-3 wing-in-ground-effect craft from its developer. 12-month production, flight testing and 20 hours of training included.',
      keywords: 'SKAT-3, wing-in-ground-effect craft, WIG craft, ground-effect vehicle, amphibious craft, pre-order, Bratsk, Irkutsk',
      ogTitle: 'SKAT-3 — pre-order a ground-effect craft from the developer',
      ogDescription: 'Your own WIG craft in 12 months. Flight testing and 20 hours of training included. Discuss the configuration directly with the developer.',
      ogLocale: 'en_US',
      siteName: 'SKAT-3 · SNOWJEEP.COM',
      imageAlt: 'SKAT-3 ground-effect craft flying above the water',
      twitterTitle: 'SKAT-3 — pre-order a ground-effect craft',
      twitterDescription: 'Built in 12 months. Flight testing and 20 hours of training included.',
      emailSubject: 'SKAT-3 pre-order enquiry',
      emailBody: 'Hello! I am interested in the SKAT-3 ground-effect craft and would like to discuss pre-ordering, configuration and production terms.',
      schemaName: 'SKAT-3 amphibious wing-in-ground-effect craft',
      schemaDescription: 'An amphibious WIG craft built to order, with flight testing and 20 hours of training.',
      schemaBrand: 'SKAT',
      schemaOffer: 'Base configuration. Terms and equipment are set out in the contract.'
    },
    a11y: { skip: 'Skip to content' },
    brand: { home: 'SKAT-3 — back to the top', name: 'SKAT-3', domain: 'SNOWJEEP.COM' },
    nav: { label: 'Main navigation', model: 'Craft', order: 'Pre-order', training: 'Training', presentation: 'Presentation', contacts: 'Contacts' },
    language: { label: 'Language selection' },
    actions: { order: 'Order', telegram: 'Message us on Telegram', email: 'Send an email', quickLabel: 'Quick actions' },
    hero: {
      kicker: 'Amphibious WIG craft · a machine for places without roads', name: 'SKAT', lead: 'Above the water.<br>New routes ahead.',
      description: 'Your own ground-effect craft with training from its developers. Built to order in Bratsk, with flight testing and a clear handover process.',
      presentation: 'Watch the presentation', assurance: 'Consultation and technical alignment come first. Payment is made only under a contract.',
      prototype: 'Flight prototype', location: 'Bratsk · 2026', factsLabel: 'Key terms',
      zoom: 'Enlarge hero photo', zoomLabel: 'Enlarge', galleryTitle: 'SKAT-3 flying above the water',
      fact1: 'months<br>to manufacture', fact2: 'hours of training<br>included', fact3: 'deposit<br>set out in the contract'
    },
    images: {
      hero: 'White SKAT-3 ground-effect craft flying above sunlit water against a blue sky',
      flight: 'SKAT-3 ground-effect craft flying above the water near Bratsk in autumn',
      cockpit: 'Instrument panel and controls inside the SKAT-3 cockpit'
    },
    model: {
      kicker: 'Not a concept. A flying prototype.', title: 'SKAT-3 gets you there<br>3 times faster',
      description: 'SKAT-3 combines a boat hull, a wing and an adapted automotive engine. It travels on water, planes, and transitions into ground-effect flight just above the surface.',
      speedUnit: 'km/h', speed: 'Speed in ground-effect mode', heightUnit: 'm', height: 'Height above the surface',
      payloadUnit: 'kg', payload: 'Payload', peopleUnit: 'people', people: 'Pilot and up to five passengers',
      sourceNote: 'Published specifications for the SKAT family. The ordered configuration and permissible operating limits are defined in the technical specification and contract.',
      sourceLink: 'Source: Ekranoplan.RF'
    },
    presentation: {
      photoCredit: 'Photo: Bratsk TV · 30 Sep 2026', kicker: 'Public presentation', date: '20 Oct 2026',
      title: 'In Irkutsk', description: 'Water launch in Bratsk · presentation in Irkutsk.',
      report: 'Report from Irkutsk', video: 'Presentation video', launch: 'First launch on water'
    },
    order: {
      kicker: 'Pre-order & production', title: 'Transparent at every stage.',
      step1Title: 'Discuss your requirements', step1Text: 'Contact us on Telegram or by email. We will agree on the configuration, operating conditions and technical specification.', step1Meta: 'No payment required',
      step2Title: 'Sign the contract', step2Text: 'We fix the price, configuration and schedule. After signing, you pay a 50% deposit.', step2Meta: '50% deposit',
      step3Title: 'Manufacture & flight testing', step3Text: 'Production takes one year. During this period, you are invited to complete 20 hours of training, included in the price.', step3Meta: '12 months + training',
      step4Title: 'Take delivery of SKAT-3', step4Text: 'Before signing the delivery and acceptance certificate, you pay the final balance and accept the completed craft.', step4Meta: '50% final payment',
      program: 'Manufacturing, flight testing and 20 hours of training form one integrated preparation programme.'
    },
    training: {
      hours: 'hours<br>with an instructor', photoCredit: 'SKAT-3 cockpit · September 2026',
      kicker: 'More than a craft — the skills to operate it', title: 'Training is already<br>included.',
      lead: 'While your craft is being manufactured and flight-tested, you learn to operate it with the developers.',
      item1: '<strong>Design and preparation</strong> — craft systems, pre-departure checks and assessment of the water surface.',
      item2: '<strong>Hands-on operation</strong> — water handling, acceleration, planing, take-off and landing.',
      item3: '<strong>Safety</strong> — weather conditions, route planning and non-routine situation procedures.',
      note: 'The programme, format and completion document are agreed before the contract is signed. Training does not replace any operating permits required by law.'
    },
    gallery: {
      kicker: 'Real footage · 2026', title: 'A closer look at SKAT-3', description: 'From shore preparation to water runs. Select a photo to inspect the details.',
      open0: 'Open photo: transport behind a car', alt0: 'SKAT-3 on a trailer behind a white car by the water', tag0: 'Mobility', title0: 'Transport behind a car',
      open1: 'Open photo: flight testing and water trials', alt1: 'Unpainted SKAT-3 by the water during flight testing and water trials', tag1: 'Flight testing & trials', title1: 'Flight testing and water trials',
      open2: 'Open photo: the designers', alt2: 'Designers Vladimir and Sergey Sedykh in a radio studio', tag2: 'Designers', title2: 'Brothers Vladimir and Sergey Sedykh',
      open3: 'Open photo: launching on water', alt3: 'SKAT-3 during its launch on water',
      open4: 'Open photo: winter SKAT-3 trial', alt4: 'Winter trial of the SKAT-3 ground-effect craft',
      close: 'Close photo', prev: 'Previous photo', next: 'Next photo'
    },
    faq: {
      kicker: 'Before you get in touch', title: 'Key facts',
      intro: 'You can discuss any question directly with Sergey Sedykh on Telegram or by email — no intermediary managers.',
      q1: 'What is included in the price?', a1: 'The base configuration, manufacturing and flight testing of the craft, plus 20 hours of training. The exact equipment and delivery terms are specified in the contract.',
      q2: 'When is the second payment due?', a2: 'The remaining 50% is paid after manufacturing and flight testing, before the delivery and acceptance certificate is signed.',
      q3: 'Can I see the craft first?', a3: 'Yes. Arrange a visit with the developer on Telegram or by email. The visit format and demonstration availability depend on the production and flight schedule.',
      q4: 'Can the craft be used commercially straight away?', a4: 'The intended operation must be agreed separately. Registration, operating approvals, crew licensing and commercial carriage depend on the configuration and applicable law.'
    },
    contact: {
      kicker: 'Next step', title: 'Let’s discuss your<br>SKAT-3',
      description: 'Message us in our Telegram group or send an email. We will discuss your requirements, the configuration and the next pre-order steps.',
      developerLabel: 'Developer', developerName: 'Sergey Romanovich Sedykh', legalName: 'Sole Proprietor S. R. Sedykh',
      telegramLabel: 'Telegram · message us here', telegramName: 'Wings of Angara · @BRATSK_WIG', emailLabel: 'Email'
    },
    social: {
      kicker: 'Telegram · news and contact', title: 'Wings of Angara:<br>contact us on Telegram',
      text: 'You can message our team through the Telegram channel and follow development, ground-effect craft trials and new flights.',
      qrAria: 'Open the Wings of Angara Telegram channel', qrAlt: 'QR code for the Wings of Angara Telegram channel, @BRATSK_WIG', qrCaption: '@BRATSK_WIG · scan with your camera'
    },
    footer: {
      navLabel: 'Footer navigation', terms: 'Terms', top: 'Back to top', copyright: '© 2026 Sole Proprietor S. R. Sedykh',
      disclaimer: 'The information on this website is not a public offer. Configuration, price, lead time and permissible operating limits are set out in the contract.'
    },
    dialog: {
      close: 'Close order window', kicker: 'Pre-order · SKAT-3', title: 'Order SKAT-3',
      description: 'Choose how to contact us. Message us on Telegram or send an email to discuss the configuration and pre-order terms.',
      note: 'This website does not send data to a server. You create and send the message yourself in the application you choose.'
    }
  }
};

let currentLanguage = 'ru';
let currentGalleryIndex = 0;

const orderDialog = document.getElementById('order-dialog');
const galleryDialog = document.getElementById('gallery-dialog');
const galleryImage = document.getElementById('lightbox-image');
const galleryTitle = document.getElementById('lightbox-title');
const galleryTag = document.getElementById('lightbox-tag');
const galleryCounter = document.getElementById('gallery-counter');

const galleryItems = [
  { src: './assets/img/skat-transport-car.jpg', alt: 'gallery.alt0', tag: 'gallery.tag0', title: 'gallery.title0' },
  { src: './assets/img/skat-trials-new.jpg', alt: 'gallery.alt1', tag: 'gallery.tag1', title: 'gallery.title1' },
  { src: './assets/img/skat-creators-studio.jpg', alt: 'gallery.alt2', tag: 'gallery.tag2', title: 'gallery.title2' },
  { src: './assets/img/skat-water.jpg', alt: 'gallery.alt3', tag: null, title: null },
  { src: './assets/img/skat-winter.jpg', alt: 'gallery.alt4', tag: null, title: null },
  { src: './assets/img/skat-hero-blue-sky.jpg', alt: 'images.hero', tag: 'hero.prototype', title: 'hero.galleryTitle' }
];

function t(key) {
  return key.split('.').reduce((value, part) => value && value[part], translations[currentLanguage]);
}

function setMeta(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute('content', value);
}

function updateMetadata() {
  const meta = translations[currentLanguage].meta;
  document.title = meta.title;
  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[name="keywords"]', meta.keywords);
  setMeta('meta[property="og:title"]', meta.ogTitle);
  setMeta('meta[property="og:description"]', meta.ogDescription);
  setMeta('meta[property="og:locale"]', meta.ogLocale);
  setMeta('meta[property="og:site_name"]', meta.siteName);
  setMeta('meta[property="og:image:alt"]', meta.imageAlt);
  setMeta('meta[name="twitter:title"]', meta.twitterTitle);
  setMeta('meta[name="twitter:description"]', meta.twitterDescription);

  const schemaElement = document.getElementById('product-schema');
  const schema = JSON.parse(schemaElement.textContent);
  schema.name = meta.schemaName;
  schema.description = meta.schemaDescription;
  schema.brand.name = meta.schemaBrand;
  schema.offers.description = meta.schemaOffer;
  delete schema.offers.price;
  delete schema.offers.priceCurrency;
  schemaElement.textContent = JSON.stringify(schema);
}

function updateContactLinks() {
  document.querySelectorAll('[data-telegram]').forEach((link) => {
    link.href = TELEGRAM_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  const meta = translations[currentLanguage].meta;
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(meta.emailSubject)}&body=${encodeURIComponent(meta.emailBody)}`;
  document.querySelectorAll('[data-email]').forEach((link) => { link.href = mailto; });
  document.querySelectorAll('[data-email-text]').forEach((element) => { element.textContent = CONTACT_EMAIL; });
}

function renderGalleryItem(index) {
  currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentGalleryIndex];
  galleryImage.src = item.src;
  galleryImage.alt = t(item.alt);
  const title = item.title ? t(item.title) : '';
  const tag = item.tag ? t(item.tag) : '';
  galleryTitle.textContent = title;
  galleryTitle.hidden = !title;
  galleryTag.textContent = tag;
  galleryTag.hidden = !tag;
  galleryDialog.setAttribute('aria-label', title || galleryImage.alt);
  galleryCounter.textContent = `${String(currentGalleryIndex + 1).padStart(2, '0')} / ${String(galleryItems.length).padStart(2, '0')}`;
}

function applyLanguage(language, updateUrl = false) {
  if (!translations[language]) return;
  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = t(element.dataset.i18n);
    if (typeof value === 'string') element.textContent = value;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    const value = t(element.dataset.i18nHtml);
    if (typeof value === 'string') element.innerHTML = value;
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    const value = t(element.dataset.i18nAriaLabel);
    if (typeof value === 'string') element.setAttribute('aria-label', value);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    const value = t(element.dataset.i18nAlt);
    if (typeof value === 'string') element.alt = value;
  });

  document.querySelectorAll('[data-set-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.setLang === language));
  });

  updateMetadata();
  updateContactLinks();
  renderGalleryItem(currentGalleryIndex);

  if (updateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    window.history.replaceState({}, '', url);
  }
}

function syncBodyLock() {
  const anyDialogOpen = document.querySelector('dialog[open]');
  document.body.classList.toggle('dialog-open', Boolean(anyDialogOpen));
}

function closeOnBackdrop(dialog) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) dialog.close();
  });
}

document.querySelectorAll('[data-open-order]').forEach((button) => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    orderDialog.showModal();
    syncBodyLock();
  });
});

document.querySelector('[data-close-dialog]').addEventListener('click', () => orderDialog.close());
orderDialog.addEventListener('close', syncBodyLock);
closeOnBackdrop(orderDialog);

document.querySelectorAll('[data-gallery]').forEach((button) => {
  button.addEventListener('click', () => {
    renderGalleryItem(Number(button.dataset.gallery));
    galleryDialog.showModal();
    syncBodyLock();
  });
});

document.querySelector('[data-hero-zoom]').addEventListener('click', () => {
  renderGalleryItem(galleryItems.length - 1);
  galleryDialog.showModal();
  syncBodyLock();
});

document.getElementById('gallery-prev').addEventListener('click', () => renderGalleryItem(currentGalleryIndex - 1));
document.getElementById('gallery-next').addEventListener('click', () => renderGalleryItem(currentGalleryIndex + 1));
document.querySelector('[data-close-lightbox]').addEventListener('click', () => galleryDialog.close());
galleryDialog.addEventListener('close', syncBodyLock);
closeOnBackdrop(galleryDialog);

galleryDialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') renderGalleryItem(currentGalleryIndex + 1);
  if (event.key === 'ArrowLeft') renderGalleryItem(currentGalleryIndex - 1);
});

document.querySelectorAll('[data-set-lang]').forEach((button) => {
  button.addEventListener('click', () => applyLanguage(button.dataset.setLang, true));
});

const requestedLanguage = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
const browserLanguage = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase();
const initialLanguage = ['ru', 'en'].includes(requestedLanguage)
  ? requestedLanguage
  : (browserLanguage.startsWith('ru') ? 'ru' : 'en');

applyLanguage(initialLanguage);

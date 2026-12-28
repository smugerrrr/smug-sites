const services = [
 {id:'wash', image:'complete-wash', prices:[600,800,1000], duration:60},
 {id:'two-phase', image:'two-phase-wash', prices:[900,1200,1500], duration:90},
 {id:'interior', image:'interior', prices:[3500,4500,5500], duration:240},
 {id:'polish', image:'polishing', prices:[5000,6500,8000], duration:360},
 {id:'ceramic', image:'ceramic', prices:[8000,10500,13000], duration:480},
 {id:'ppf', image:'paint-protection', prices:[15000,20000,25000], duration:480},
 {id:'leather', image:'leather', prices:[1800,2400,3000], duration:120}
];
const words = {
 ua:{
  nav:['Головна','Послуги','Прайс','Галерея','Про нас','Контакти'],
  book:'Записатися', our:'Наші послуги', hero:['ЧИСТОТА.','ТОЧНІСТЬ.','КОНТРОЛЬ.'],
  sub:'Преміальний автомийний та детейлінг-центр. Догляд за автомобілем до останньої деталі.',
  studio:'ДЕТЕЙЛІНГ-СТУДІЯ / УКРАЇНА', scroll:'Гортайте вниз', system:'СТУДІЯ АКТИВНА', section:'Розділ',
  expertise:'НАПРЯМИ РОБОТИ', services:'Наші послуги', serviceIntro:'Від делікатного миття до комплексного захисту кузова. Кожен етап під контролем.',
  allServices:'Усі послуги', from:'від', details:'Детальніше', minutes:'хв', hours:'год', price:'Прайс-лист', priceIntro:'Вартість залежить від категорії автомобіля та стану поверхонь.',
  categories:['Седан','Кросовер','Позашляховик'], service:'Послуга', category:'Категорія авто', date:'Дата', time:'Час', name:'Ваше ім’я', phone:'Номер телефону',
  booking:'Онлайн-запис', bookingIntro:'Оберіть послугу та зручний час. Ми зв’яжемося з вами для уточнення деталей.',
  choose:'Оберіть', submit:'Підтвердити запис', available:'Доступний час', noSlots:'На цю дату немає вільного часу. Оберіть іншу дату.',
  loading:'Завантаження часу…', error:'Не вдалося виконати запит. Спробуйте ще раз.', conflict:'Цей час уже зайнятий. Оберіть інший.',
  success:'Заявку прийнято', successText:'Ваш запис збережено. Ми зателефонуємо, щоб уточнити деталі.', reference:'Номер заявки', again:'Новий запис',
  gallery:'Галерея', galleryIntro:'Фактури, фініш і процес. Візуальна добірка робіт студії.', about:'Про студію',
  aboutIntro:'BRUTAL AUTO — студія догляду за автомобілями з увагою до матеріалів, технології та фінішного результату.',
  principles:['Делікатний підхід','Контроль кожного етапу','Захист поверхонь'],
  principleText:['Підбираємо метод очищення відповідно до матеріалу та стану поверхні.','Оцінюємо кузов і салон перед початком та перевіряємо результат у студійному світлі.','Використовуємо спеціалізовані засоби й захисні покриття відповідно до завдання.'],
  contacts:'Контакти', contactIntro:'Зв’яжіться зі студією або залиште заявку на зручний час.', location:'Локація', city:'Київ, Україна', schedule:'Графік роботи', daily:'Щодня, 09:00–19:00', contactLabel:'Зв’язок',
  note:'Ціни орієнтовні. Остаточну вартість узгоджуємо після огляду автомобіля.', footer:'Автомийка та детейлінг-центр', demo:'Демонстраційні контакти', back:'Назад', galleryAll:'Уся галерея', menu:'Меню', close:'Закрити',
  filter:['Усі','Миття','Детейлінг','Захист'], galleryTitles:['Комплексне миття','Двохфазне миття','Деталі салону','Корекція лаку','Захисне покриття','Фініш кузова'],
  serviceNames:['Комплексна мийка','Двофазна мийка','Хімчистка салону','Полірування кузова','Керамічне покриття','Захисна плівка PPF','Догляд за шкірою'],
  descriptions:['Ретельне зовнішнє миття, очищення дисків, сушіння та базове прибирання салону.','Попереднє безконтактне очищення піною та делікатне ручне миття кузова.','Глибоке очищення оббивки, килимів і доступних елементів салону з контрольованим сушінням.','Корекція дрібних дефектів лаку та відновлення глибини блиску кузова.','Нанесення захисного керамічного складу на підготовлений лакофарбовий шар.','Оклеювання вразливих зон або кузова прозорою захисною плівкою.','Очищення, кондиціонування та захист шкіряних поверхонь салону.']
 },
 ru:{
  nav:['Главная','Услуги','Прайс','Галерея','О нас','Контакты'],
  book:'Записаться', our:'Наши услуги', hero:['ЧИСТОТА.','ТОЧНОСТЬ.','КОНТРОЛЬ.'],
  sub:'Премиальный автомоечный и детейлинг-центр. Уход за автомобилем до последней детали.',
  studio:'ДЕТЕЙЛИНГ-СТУДИЯ / УКРАИНА', scroll:'Листайте вниз', system:'СТУДИЯ АКТИВНА', section:'Раздел',
  expertise:'НАПРАВЛЕНИЯ РАБОТЫ', services:'Наши услуги', serviceIntro:'От деликатной мойки до комплексной защиты кузова. Каждый этап под контролем.',
  allServices:'Все услуги', from:'от', details:'Подробнее', minutes:'мин', hours:'ч', price:'Прайс-лист', priceIntro:'Стоимость зависит от категории автомобиля и состояния поверхностей.',
  categories:['Седан','Кроссовер','Внедорожник'], service:'Услуга', category:'Категория авто', date:'Дата', time:'Время', name:'Ваше имя', phone:'Номер телефона',
  booking:'Онлайн-запись', bookingIntro:'Выберите услугу и удобное время. Мы свяжемся с вами для уточнения деталей.',
  choose:'Выберите', submit:'Подтвердить запись', available:'Доступное время', noSlots:'На эту дату нет свободного времени. Выберите другую дату.',
  loading:'Загрузка времени…', error:'Не удалось выполнить запрос. Попробуйте ещё раз.', conflict:'Это время уже занято. Выберите другое.',
  success:'Заявка принята', successText:'Ваша запись сохранена. Мы позвоним, чтобы уточнить детали.', reference:'Номер заявки', again:'Новая запись',
  gallery:'Галерея', galleryIntro:'Фактуры, финиш и процесс. Визуальная подборка работ студии.', about:'О студии',
  aboutIntro:'BRUTAL AUTO — студия ухода за автомобилями с вниманием к материалам, технологии и финишному результату.',
  principles:['Деликатный подход','Контроль каждого этапа','Защита поверхностей'],
  principleText:['Подбираем метод очистки по материалу и состоянию поверхности.','Оцениваем кузов и салон перед началом и проверяем результат в студийном свете.','Используем специализированные средства и покрытия под задачу.'],
  contacts:'Контакты', contactIntro:'Свяжитесь со студией или оставьте заявку на удобное время.', location:'Локация', city:'Киев, Украина', schedule:'График работы', daily:'Ежедневно, 09:00–19:00', contactLabel:'Связь',
  note:'Цены ориентировочные. Окончательную стоимость согласуем после осмотра автомобиля.', footer:'Автомойка и детейлинг-центр', demo:'Демонстрационные контакты', back:'Назад', galleryAll:'Вся галерея', menu:'Меню', close:'Закрыть',
  filter:['Все','Мойка','Детейлинг','Защита'], galleryTitles:['Комплексная мойка','Двухфазная мойка','Детали салона','Коррекция лака','Защитное покрытие','Финиш кузова'],
  serviceNames:['Комплексная мойка','Двухфазная мойка','Химчистка салона','Полировка кузова','Керамическое покрытие','Защитная плёнка PPF','Уход за кожей'],
  descriptions:['Тщательная наружная мойка, очистка дисков, сушка и базовая уборка салона.','Предварительная бесконтактная очистка пеной и деликатная ручная мойка кузова.','Глубокая очистка обивки, ковров и доступных элементов салона с контролируемой сушкой.','Коррекция мелких дефектов лака и восстановление глубины блеска кузова.','Нанесение защитного керамического состава на подготовленный лакокрасочный слой.','Оклейка уязвимых зон или кузова прозрачной защитной плёнкой.','Очистка, кондиционирование и защита кожаных поверхностей салона.']
 },
 en:{
  nav:['Home','Services','Pricing','Gallery','About','Contacts'],
  book:'Book a visit', our:'Our services', hero:['CLEANLINESS.','PRECISION.','CONTROL.'],
  sub:'Premium car wash and detailing studio. Automotive care down to the last detail.',
  studio:'DETAILING STUDIO / UKRAINE', scroll:'Scroll down', system:'STUDIO ACTIVE', section:'Section',
  expertise:'OUR EXPERTISE', services:'Our services', serviceIntro:'From a gentle wash to complete paint protection. Every stage is under control.',
  allServices:'All services', from:'from', details:'View details', minutes:'min', hours:'hr', price:'Price list', priceIntro:'Pricing depends on vehicle category and surface condition.',
  categories:['Sedan','Crossover','SUV'], service:'Service', category:'Vehicle category', date:'Date', time:'Time', name:'Your name', phone:'Phone number',
  booking:'Online booking', bookingIntro:'Choose a service and a convenient time. We will contact you to confirm the details.',
  choose:'Select', submit:'Confirm booking', available:'Available times', noSlots:'No times are available on this date. Please choose another date.',
  loading:'Loading availability…', error:'The request could not be completed. Please try again.', conflict:'This time is already taken. Please select another.',
  success:'Request received', successText:'Your booking request is saved. We will call to confirm the details.', reference:'Request number', again:'New booking',
  gallery:'Gallery', galleryIntro:'Surfaces, finishes and process. A visual selection from the studio.', about:'About the studio',
  aboutIntro:'BRUTAL AUTO is an automotive care studio focused on materials, process and finish.',
  principles:['Gentle treatment','Quality at every stage','Surface protection'],
  principleText:['We select cleaning methods to suit each material and its condition.','We inspect the vehicle before work and check the finish under studio lighting.','We use specialist products and protective coatings suited to the task.'],
  contacts:'Contacts', contactIntro:'Contact the studio or request a convenient appointment.', location:'Location', city:'Kyiv, Ukraine', schedule:'Opening hours', daily:'Daily, 09:00–19:00', contactLabel:'Contact',
  note:'Prices are indicative. The final price is agreed after a vehicle inspection.', footer:'Car wash and detailing studio', demo:'Demo contact details', back:'Back', galleryAll:'Full gallery', menu:'Menu', close:'Close',
  filter:['All','Wash','Detailing','Protection'], galleryTitles:['Complete wash','Two-phase wash','Interior details','Paint correction','Protective coating','Body finish'],
  serviceNames:['Complete car wash','Two-phase wash','Interior deep cleaning','Paint polishing','Ceramic coating','PPF protection film','Leather interior care'],
  descriptions:['Thorough exterior wash, wheel cleaning, drying and basic interior cleaning.','Touchless foam pre-wash followed by a gentle hand wash.','Deep cleaning of upholstery, carpets and accessible interior surfaces with controlled drying.','Correction of minor clear-coat defects and restoration of paint gloss.','Application of a protective ceramic coating to prepared paintwork.','Application of clear paint protection film to vulnerable areas or the entire body.','Cleaning, conditioning and protection of leather interior surfaces.']
 }
};


const studio = {
 demo:true,
 phone:'+380 00 000 00 00',
 email:'studio@brutal-auto.example'
};
Object.assign(words.ua,{
 unit:'ДЕТЕЙЛІНГ / ЦЕХ', visual:'ВІЗУАЛЬНИЙ ЖУРНАЛ', priceCode:'ПРАЙС', studioCode:'СТУДІЯ', contactCode:'КОНТАКТ', appointmentCode:'ЗАПИС',
 phoneLabel:'Телефон', emailLabel:'Електронна пошта', galleryNote:'Фотографії наведено для ілюстрації напрямів роботи.', demoNote:'Контакти та локація наведені для прикладу.'
});
Object.assign(words.ru,{
 unit:'ДЕТЕЙЛИНГ / ЦЕХ', visual:'ВИЗУАЛЬНЫЙ ЖУРНАЛ', priceCode:'ПРАЙС', studioCode:'СТУДИЯ', contactCode:'КОНТАКТ', appointmentCode:'ЗАПИСЬ',
 phoneLabel:'Телефон', emailLabel:'Электронная почта', galleryNote:'Фотографии иллюстрируют направления работы.', demoNote:'Контакты и локация приведены для примера.'
});
Object.assign(words.en,{
 unit:'DETAILING / BAY', visual:'VISUAL LOG', priceCode:'PRICE', studioCode:'STUDIO', contactCode:'CONTACT', appointmentCode:'BOOKING',
 phoneLabel:'Phone', emailLabel:'Email', galleryNote:'Photography illustrates the studio’s areas of work.', demoNote:'Contact details and location are examples.'
});
Object.assign(words.ua,{language:'Мова'});
Object.assign(words.ru,{language:'Язык'});
Object.assign(words.en,{language:'Language'});

Object.assign(words.ua,{offlineNotice:'Демонстраційний режим. Заявки зберігаються лише в цьому браузері та не надсилаються студії.',offlineSuccess:'Заявку збережено лише в цьому браузері.',bookingIntro:'Оберіть послугу та час для демонстраційного запису.'});
Object.assign(words.ru,{offlineNotice:'Демонстрационный режим. Заявки сохраняются только в этом браузере и не отправляются студии.',offlineSuccess:'Заявка сохранена только в этом браузере.',bookingIntro:'Выберите услугу и время для демонстрационной записи.'});
Object.assign(words.en,{offlineNotice:'Demo mode. Requests are stored only in this browser and are not sent to the studio.',offlineSuccess:'The request was saved in this browser only.',bookingIntro:'Choose a service and time for a demo booking.'});

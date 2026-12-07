/* ============================================================
   АРХИВ ДУУ · БЮРО ОСОБЫХ ПРОЕКТОВ · ДЕЛО №2026
   Все тексты редактируются здесь: CREW / STEPS / ARCHIVE / RESULTS /
   LOOT / ACHIEVEMENTS / QUIZ / BS_QUOTES / TICKER
   ============================================================ */

/* ---------- СЛОГАН ХИРО (выбран ВАРИАНТ 03 — детективная концепция)
   Другие варианты на выбор — замените разметку #headline и .hero-sub в index.html:

   ВАРИАНТ 01 · КОМАНДНАЯ ИСТОРИЯ
   «Нас объединил вызов. Командой нас сделали результаты.»
   Подзаголовок: «Десять человек, разные характеры и опыт.
   Одна цель — превратить сложные изменения в работающие решения.»

   ВАРИАНТ 02 · ПРОЕКТНАЯ МИССИЯ
   «Превращаем сложное в понятное. Разрозненное — в системное.
   Изменения — в результат.»
   Подзаголовок: «Мы не просто реализуем проекты.
   Мы меняем то, как работает бизнес.»
--------------------------------------------------------------- */

/* ---------- АФОРИЗМЫ ДЛЯ БЕГУЩЕЙ СТРОКИ ---------- */
const TICKER = [
  '2026-й проверял нас на прочность. Мы проверяли процессы на эффективность',
  'Нас никто не готовил к лёгкому году. Хорошо, что мы и не рассчитывали',
  'Пока Меркурий был ретроградным, мы двигались только вперёд',
];

/* ---------- ЛИЧНЫЕ ДЕЛА АГЕНТОВ ----------
   photo — опционально: './assets/crew/agent01.jpg'
   secret — секретный факт; где нет, стоит «Пока засекречен» */
const SUITS = {
  spades:   'M12 3c-2 4-6 5.5-6 9a4.5 4.5 0 0 0 3.6 4.4L8 20h8l-1.6-3.6A4.5 4.5 0 0 0 18 12c0-3.5-4-5-6-9z',
  hearts:   'M12 20s-7-4.5-8.5-9A4.6 4.6 0 0 1 12 6.5 4.6 4.6 0 0 1 20.5 11C19 15.5 12 20 12 20z',
  diamonds: 'M12 3l6 9-6 9-6-9z',
  clubs:    'M12 4a3 3 0 1 1-2.8 4A3 3 0 1 0 9 12.9 3 3 0 1 1 15 12.9 3 3 0 1 0 13.8 8 3 3 0 1 1 12 4zM11 14h2l.5 5h-3z',
};
const CREW = [
  { nick: "Стратег", name: "Анна Батищева", suit: "spades", photo: './assets/photos/strateg.jpg',
    desc: "Видит целое за множеством деталей и ведёт команду к результату.",
    mission: "Сосредотачиваю усилия команды на том, что действительно важно.",
    power: "Умею отказаться от второстепенного, чтобы выиграть главное.",
    secret: "Планирует даже спонтанность, коллекционирует непрочитанные книги и за два часа превращает любопытство в новый навык." },
  { nick: "Архитектор", name: "Светлана Роннова", suit: "diamonds", photo: './assets/photos/arhitector.jpg',
    desc: "Выстраивает понятную архитектуру сложных процессов.",
    mission: "Проектирую то, как мы будем работать завтра.",
    power: "Умею соединять разные требования в единую архитектуру.",
    secret: "Проектирует нестандартные решения даже за пределами офиса: от путешествий по 30 странам мира до внедрения новых бытовых навыков у собственного кота." },
  { nick: "Интегратор", name: "Роман Зонов", suit: "clubs", photo: './assets/photos/integrator.jpg',
    desc: "Соединяет то, что должно работать вместе: системы, людей и решения.",
    mission: "Создаю единый контур взаимодействия людей и систем.",
    power: "Свободно говорю на двух языках — бизнеса и ИТ.",
    secret: "Одинаково уверенно интегрируется в любую среду: от торжественных церемоний в Кремле до травмпункта после пляжного волейбола." },
  { nick: "Оптимизатор", name: "Ксения Нуждина", suit: "diamonds", photo: './assets/photos/optimizator.jpg',
    desc: "Освобождает процессы от лишнего, сохраняя главное.",
    mission: "Оставляю только то, что работает на результат.",
    power: "Нахожу более простой путь без потери качества.",
    secret: "Оптимизировала даже дачу: минимум труда, максимум удовольствия. Грядки проверку на эффективность не прошли." },
  { nick: "Технолог", name: "Константин Хрипунов", suit: "clubs", photo: './assets/photos/tehnolog.jpg',
    desc: "Превращает потребности бизнеса в реализуемые ИТ-решения.",
    mission: "Формулирую требования так, чтобы бизнес-идея могла стать технологией.",
    power: "Одинаково хорошо понимаю логику таблиц и кода.",
    secret: "Открыл собственное конструкторское бюро для технических экспериментов. Официальный адрес — гараж." },
  { nick: "Навигатор", name: "Анастасия Старкова", suit: "hearts", photo: './assets/photos/navigator2.jpg',
    desc: "Определяет направление движения и помогает команде сохранять нужный темп.",
    mission: "Прокладываю понятный маршрут даже в условиях неопределённости.",
    power: "Умею менять маршрут, не меняя цели.",
    secret: "Всегда ищет кратчайший путь к цели. Исключение — шопинг в Китае, где каждый обходной маршрут заслуживает внимания." },
  { nick: "Детектив", name: "Елена Ткачева", suit: "spades", photo: './assets/photos/detektid.jpg',
    desc: "Сопоставляет факты, проверяет гипотезы и выявляет скрытые закономерности.",
    mission: "Отделяю факты от предположений, чтобы решения были обоснованными.",
    power: "Умею задавать вопросы, которые меняют представление о проблеме.",
    secret: "Обладает уникальным даром предвидения: необходимое уже готово, когда остальные только собираются об этом попросить." },
  { nick: "Методолог", name: "Жанна Алекаева", suit: "clubs", photo: './assets/photos/metodolog.jpg',
    desc: "Превращает накопленный опыт в единые стандарты работы.",
    mission: "Делаю правила работы ясными и однозначными.",
    power: "Нахожу место в системе даже для исключений.",
    secret: "В совершенстве освоила методологию создания интерьерных кукол. Пришивание пуговиц официально отнесла к непрофильным функциям." },
  { nick: "Визионер", name: "Ирина Розе", suit: "diamonds", photo: './assets/photos/visioner.jpg',
    desc: "Видит перспективы развития за пределами текущих задач.",
    mission: "Определяю, какие решения сегодня обеспечат преимущества завтра.",
    power: "Нахожу возможности там, где другие закрывают дело.",
    secret: "Считает, что для объективной оценки ситуации необходимо подняться над ней. Теория успешно проверена на Эльбрусе." },
  { nick: "Переговорщик", name: "Юлия Калинина", suit: "hearts", photo: './assets/photos/peregovorshik.jpg',
    desc: "Находит общее решение там, где интересы расходятся.",
    mission: "Защищаю интересы проекта убедительными аргументами.",
    power: "Нахожу точки согласия даже в тупиковых переговорах.",
    secret: "Верит в сказочных принцев. Но даже у них аргументы должны быть убедительными, а данные — подтверждёнными." },
];

/* ---------- СЦЕНАРИЙ ОПЕРАЦИИ ---------- */
const STEPS = [
  { num: 'Этап 01', title: 'Разведка',    text: 'Изучаем бизнес-процессы, выявляем различия и точки для изменений.',
    tags: ['обследование', 'процессы'] },
  { num: 'Этап 02', title: 'Архитектура', text: 'Проектируем целевую модель и формируем требования.',
    tags: ['целевая модель', 'требования'] },
  { num: 'Этап 03', title: 'Диспозиция',  text: 'Согласовываем решения, распределяем роли и определяем план действий.',
    tags: ['согласование', 'план реализации'] },
  { num: 'Этап 04', title: 'Внедрение',   text: 'Обеспечиваем переход от проектирования к практической реализации, тестируем решения и сопровождаем изменения.',
    tags: ['внедрение', 'тестирование'] },
];

/* ---------- ОПЕРАЦИИ В РАБОТЕ ----------
   verdict — итог дела; status — текущий статус */
const ARCHIVE = [
  { no: "001", title: "«Связать несвязанное»", cat: "Интеграции",
    proj: "Проект «Интеграция 1С:ERP.УХ и УХ»",
    circumstances: "Обеспечить обмен НСИ, заявками на оплату и статусами платёжных поручений между ERP.УХ и УХ.",
    investigation: "Проработаны сценарии интеграции, согласованы требования к обмену и организовано взаимодействие участников.",
    status: "Интеграционный контур охватывает 8 ДЗО. Сценарии и требования проработаны, тестирование обменов продолжается.",
    verdict: "" },
  { no: "002", title: "«Финансы под контролем»", cat: "Финансы",
    proj: "Проект «Бюджетный процесс, БКиДУ, РУЗ и МСФО»",
    circumstances: "Выстроить единую целевую модель бюджетирования, договорного учёта, РУЗ и МСФО в ERP.УХ.",
    investigation: "Проведено обследование, сформированы требования и целевые сценарии бизнес-процессов.",
    status: "БФТ готовятся к согласованию с функциональными заказчиками и ИТ.",
    verdict: "" },
  { no: "003", title: "«Цифровой след»", cat: "Налоговый мониторинг",
    proj: "Проект «Налоговый мониторинг и документооборот»",
    circumstances: "Обеспечить полноту и прозрачность документооборота ДЗО для перехода на налоговый мониторинг.",
    investigation: "Определены категории и маршруты документов, сформированы требования к 1С:ДО и интеграциям.",
    status: "Подготовлены учебные материалы и сценарии тестирования.",
    verdict: "" },
  { no: "004", title: "«Фокус на главном»", cat: "Оптимизация",
    proj: "Проект «Оптимизация непрофильных функций»",
    circumstances: "Освободить ресурс бухгалтерии для профильных задач, сократив нагрузку от непрофильных функций.",
    investigation: "Проведено обследование, выявлены непрофильные операции и оценена их трудоёмкость.",
    status: "Подготовлены предложения, как перераспределить функции и высвободить ресурс бухгалтерии.",
    verdict: "" },
  { no: "005", title: "«Куда уходит время?»", cat: "Учет трудозатрат",
    proj: "Проект «Таймшит бухгалтерии»",
    circumstances: "Обеспечить прозрачность трудозатрат и объективную оценку фактической загрузки бухгалтерии.",
    investigation: "Требования к учёту загрузки бухгалтерии оформлены в БФТ и переданы в разработку.",
    status: "Проект перешёл к этапу реализации.",
    verdict: "" },
];

/* ---------- ПЕРЕНЕСЕННЫЕ РЕЗУЛЬТАТЫ ОПЕРАЦИЙ ---------- */
const RESULTS = [
  { value: '100%', label: 'Автономность',
    desc: 'Контрольные процедуры закрытия выполняются бухгалтерией самостоятельно.' },
  { value: '20 млн ₽', label: 'Экономический эффект',
    desc: 'По проекту РТК-ЦОД' },
];

/* ---------- ДОКАЗАТЕЛЬСТВА ---------- */
const LOOT = [
  { value: 42,  label: 'базы 1С введены в эксплуатацию', note: '' },
  { value: 13,  label: 'ДЗО переведены в ОЦО', note: 'Организационная трансформация' },
  { value: 3,   label: 'ДЗО переведены на ERP.УХ', note: 'Технологическая трансформация' },
  { value: 5,   label: 'ДЗО переведены на типовые решения 1С ОЦО', note: '' },
  { value: 120, suffix: '+', label: 'Участников проектных команд', emphasis: true,
    note: 'Представители ДЗО, ОЦО и смежных подразделений, вовлечённые в реализацию проектов.' },
  { value: 105, prefix: '≈', suffix: '+', label: 'Встреч с Дмитрием Пересветовым', emphasis: true,
    note: 'Пожалуй, самый стабильный элемент нашего проектного календаря.<br>По неофициальным подсчётам команды.' },
];

/* ---------- НОВЫЕ ДОСТИЖЕНИЯ ---------- */
const ACHIEVEMENTS = [
  { kicker: 'Технологическое достижение', title: 'Первые в ЦЕС',
    desc: 'Универсальная потоковая интеграция на ПРОД УХ',
    points: ['Бесконечные объемы данных', 'Высокая стабильность работы', 'Масштабируемость на любое ДЗО'] },
  { kicker: 'Новый уровень', title: 'За пределами стандартов',
    desc: 'Подготовка первых в ЦЕС ДЗО к налоговому мониторингу на ERP.УХ',
    points: ['Новая архитектура решения для ERP.УХ', 'Единые правила работы с документами', 'Решение проблемы задвоение контрагентов в ГК «Ростелеком»'] },
];

/* ---------- ВИКТОРИНА «УГАДАЙ, КТО ЭТО СКАЗАЛ» ----------
   Демо-цитаты: замените на реальные фразы команды! */
const QUIZ = [
  { quote: '«Пока Меркурий был ретроградным, мы двигались только вперёд»',
    answer: 'Стратег', options: ['Стратег', 'Детектив', 'Визионер', 'Оптимизатор'] },
  { quote: '«Если процесс нельзя нарисовать на одной странице — он ещё не готов»',
    answer: 'Архитектор', options: ['Технолог', 'Архитектор', 'Методолог', 'Навигатор'] },
  { quote: '«Давайте сначала найдём первопричину, а уже потом чинить»',
    answer: 'Детектив', options: ['Оптимизатор', 'Переговорщик', 'Детектив', 'Интегратор'] },
  { quote: '«Я просто спросил „а зачем?“ — и мы сэкономили неделю»',
    answer: 'Оптимизатор', options: ['Навигатор', 'Оптимизатор', 'Визионер', 'Технолог'] },
  { quote: '«Дедлайн не горит. Он тлеет, пока не станет поздно»',
    answer: 'Методолог', options: ['Методолог', 'Стратег', 'Архитектор', 'Переговорщик'] },
];

/* ---------- МИНИ-ЦИТАТЫ «ЗА КАДРОМ» ---------- */
const BS_QUOTES = [
  { text: 'Самая длинная фраза года: «Это же просто небольшая доработка».', who: 'Из командного чата' },
  { text: 'Традиция: сложное совещание начинается с кофе. Очень сложное — с двух.', who: 'Командная традиция' },
  { text: 'Нужно было ещё вчера.', who: 'Единица измерения времени · из проектного календаря' },
  { text: 'Если всё идёт по плану, значит, пора актуализировать план.', who: 'Закон проектного оптимизма · неписаные правила команды' },
];

/* ============================================================ */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const initials = (name) => name.split(' ').filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();

/* --- бегущая строка --- */
const tickerTrack = document.getElementById('tickerTrack');
const tickerHTML = TICKER.map(t => `<span><i>✦</i>«${t}»</span>`).join('');
tickerTrack.innerHTML = reduced ? tickerHTML : tickerHTML + tickerHTML;

/* --- досье: карточки --- */
const crewGrid = document.getElementById('crewGrid');
crewGrid.innerHTML = CREW.map((p, i) => `
  <button class="dossier rise" style="transition-delay:${(i % 5) * 70}ms" data-agent="${i}"
          aria-haspopup="dialog" aria-label="Личное дело агента ${String(i + 1).padStart(3, '0')}: ${p.nick}">
    ${p.photo ? `<img class="dossier-photo" src="${p.photo}" alt="" loading="lazy" decoding="async">` : ''}
    <span class="dossier-shade" aria-hidden="true"></span>
    <div class="code">
      <span class="monogram" aria-hidden="true">${initials(p.name)}</span>
    </div>
    <div class="dossier-content">
      <h3 class="nick${p.nick.length >= 11 ? ' long' : ''}">${p.nick}</h3>
      <p class="desc">${p.desc}</p>
      <p class="open-hint">Открыть личное дело ↗</p>
    </div>
  </button>`).join('');

/* --- досье: модальное окно --- */
const modal = document.getElementById('agentModal');
const modalIn = document.getElementById('modalIn');
let lastTrigger = null;

function openAgent(i) {
  const p = CREW[i];
  modalIn.innerHTML = `
    <div class="modal-top">
      <span class="modal-case">Личное дело № ${String(i + 1).padStart(3, '0')}</span>
      <button class="modal-close" id="modalClose" aria-label="Закрыть личное дело">×</button>
    </div>
    <div class="modal-id">
      <div class="avatar">${p.photo ? `<img src="${p.photo}" alt="${p.name}">` : initials(p.name)}</div>
      <div>
        <h3 id="modalName">${p.name}</h3>
        <p class="who">Позывной: ${p.nick} · Агент ${String(i + 1).padStart(3, '0')}</p>
      </div>
    </div>
    <div class="modal-fields">
      <div class="f"><p class="k">Миссия</p><p class="v">${p.mission}</p></div>
      <div class="f"><p class="k">Суперсила</p><p class="v">${p.power}</p></div>
      <div class="f"><p class="k">Секретный факт</p><p class="v">${p.secret}</p></div>
    </div>
    <span class="modal-stamp">Дело №2026 · рассекречено</span>`;
  modal.showModal();
  document.getElementById('modalClose').addEventListener('click', () => modal.close());
  document.getElementById('modalClose').focus();
}
crewGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-agent]');
  if (!btn) return;
  lastTrigger = btn;
  openAgent(Number(btn.dataset.agent));
});
modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', () => { if (lastTrigger) lastTrigger.focus(); });

/* --- сценарий операции --- */
document.getElementById('steps').innerHTML = STEPS.map((s, i) => `
  <div class="step rise" style="transition-delay:${i * 60}ms">
    <span class="node" aria-hidden="true"></span>
    <span class="num">${s.num}</span>
    <h3>${s.title}</h3>
    <p>${s.text}</p>
    <div class="meta">${s.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
  </div>`).join('');

/* --- операции в работе: аккордеон --- */
const archiveList = document.getElementById('archiveList');
archiveList.innerHTML = ARCHIVE.map((c, i) => `
  <div class="case-row rise">
    <button class="case-head" aria-expanded="false" aria-controls="caseBody${i}" id="caseHead${i}">
      <span class="no">Досье № ${c.no}</span>
      <span class="ttl">${c.title}</span>
      <span class="cat">${c.cat}</span>
      <span class="arr" aria-hidden="true">+</span>
    </button>
    <div class="case-body" id="caseBody${i}" role="region" aria-labelledby="caseHead${i}" hidden>
      <p class="proj">${c.proj}</p>
      <h4>Обстоятельства дела</h4>
      <p>${c.circumstances}</p>
      <h4>Ход расследования</h4>
      <p>${c.investigation}</p>
      ${c.status ? `<div class="case-verdict"><p class="k">Статус дела</p><p class="v">${c.status}</p></div>` : ''}
      ${c.verdict ? `<div class="case-verdict"><p class="k">Вердикт</p><p class="v">${c.verdict}</p></div>` : ''}
    </div>
  </div>`).join('');
archiveList.addEventListener('click', (e) => {
  const head = e.target.closest('.case-head');
  if (!head) return;
  const body = document.getElementById(head.getAttribute('aria-controls'));
  const open = head.getAttribute('aria-expanded') === 'true';
  head.setAttribute('aria-expanded', String(!open));
  body.hidden = open;
  head.closest('.case-row').classList.toggle('open', !open);
});

/* --- перенесённые результаты и доказательства --- */
document.getElementById('resultGrid').innerHTML = RESULTS.map((r, i) => `
  <div class="result rise${r.value ? '' : ' no-value'}" style="transition-delay:${i * 90}ms">
    ${r.value ? `<p class="result-val">${r.value}</p>` : ''}
    <p class="result-label">${r.label}</p>
    <p class="result-desc">${r.desc}</p>
  </div>`).join('');

document.getElementById('lootGrid').innerHTML = LOOT.map((m, i) => `
  <div class="loot rise${m.emphasis ? ' emphasis' : ''}" style="transition-delay:${i * 70}ms">
    <p class="val"><span data-count="${m.value}" data-decimals="${m.decimals || 0}" data-prefix="${m.prefix || ''}" data-suffix="${m.suffix || ''}">${m.prefix || ''}0</span></p>
    ${m.label ? `<p class="lbl">${m.label}</p>` : ''}
    ${m.note ? `<p class="note">${m.note}</p>` : ''}
  </div>`).join('');

document.getElementById('achievementGrid').innerHTML = ACHIEVEMENTS.map((a, i) => `
  <article class="achievement rise" style="transition-delay:${i * 90}ms">
    <p class="achievement-kicker">${a.kicker}</p>
    <h3>${a.title}</h3>
    <p class="achievement-desc">${a.desc}</p>
    <ul>${a.points.map(point => `<li>${point}</li>`).join('')}</ul>
  </article>`).join('');

/* --- цитаты «за кадром» --- */
document.getElementById('bsQuotes').innerHTML = BS_QUOTES.map(q => `
  <p class="bs-quote">«${q.text}»<br><b>${q.who}</b></p>`).join('');

/* --- викторина --- */
const quizEl = document.getElementById('quiz');
let qIndex = 0, qScore = 0, qAnswered = false;

function renderQuiz() {
  if (qIndex >= QUIZ.length) {
    quizEl.innerHTML = `
      <div class="q-top"><span class="q-count">Викторина окончена</span></div>
      <p class="q-quote">Ваш результат: ${qScore} из ${QUIZ.length}</p>
      <p class="q-verdict" style="margin-top:10px">${qScore === QUIZ.length ? 'Вы явно были на всех наших совещаниях.' : 'Загляните к нам за кадр ещё раз.'}</p>
      <div class="q-foot"><span></span><button class="btn btn-ghost q-next q-restart" id="qRestart">Сыграть ещё раз</button></div>`;
    document.getElementById('qRestart').addEventListener('click', () => { qIndex = 0; qScore = 0; renderQuiz(); });
    return;
  }
  qAnswered = false;
  const q = QUIZ[qIndex];
  quizEl.innerHTML = `
    <div class="q-top">
      <span class="q-count">Угадай, кто это сказал · ${qIndex + 1}/${QUIZ.length}</span>
      <span class="q-score">Счёт: ${qScore}</span>
    </div>
    <p class="q-quote">${q.quote}</p>
    <div class="q-opts">
      ${q.options.map(o => `<button class="q-opt" data-opt="${o}">${o}</button>`).join('')}
    </div>
    <div class="q-foot"><p class="q-verdict" id="qVerdict"></p><span id="qNextSlot"></span></div>`;
  quizEl.querySelectorAll('.q-opt').forEach(btn => {
    btn.addEventListener('click', () => answerQuiz(btn, q));
  });
}
function answerQuiz(btn, q) {
  if (qAnswered) return;
  qAnswered = true;
  const ok = btn.dataset.opt === q.answer;
  if (ok) qScore++;
  quizEl.querySelectorAll('.q-opt').forEach(b => {
    b.disabled = true;
    if (b.dataset.opt === q.answer) b.classList.add('correct');
    else if (b === btn && !ok) b.classList.add('wrong');
  });
  quizEl.querySelector('.q-score').textContent = `Счёт: ${qScore}`;
  document.getElementById('qVerdict').textContent = ok ? 'В точку!' : `Это сказал(а) ${q.answer}.`;
  const next = document.createElement('button');
  next.className = 'btn btn-gold q-next';
  next.textContent = qIndex + 1 < QUIZ.length ? 'Дальше' : 'Итог';
  next.addEventListener('click', () => { qIndex++; renderQuiz(); });
  document.getElementById('qNextSlot').appendChild(next);
  next.focus();
}
renderQuiz();

/* --- появление блоков --- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.18 });
document.querySelectorAll('.rise').forEach(el => io.observe(el));

/* --- подсветка слов заголовка при скролле --- */
const headline = document.getElementById('headline');
const words = headline.querySelectorAll('.w');
if (!reduced) {
  const hl = () => {
    const r = headline.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.55)));
    const k = Math.floor(p * words.length + 0.0001);
    words.forEach((w, i) => { w.style.opacity = i < k ? 1 : 0.32; });
  };
  addEventListener('scroll', hl, { passive: true });
  hl();
} else {
  words.forEach(w => { w.style.opacity = 1; });
}

/* --- параллакс фона хиро --- */
const heroBg = document.querySelector('.hero-bg');
if (!reduced && heroBg) {
  addEventListener('scroll', () => {
    const y = scrollY;
    if (y < innerHeight * 1.2) heroBg.style.transform = `translateY(${y * 0.22}px)`;
  }, { passive: true });
}

/* --- заполнение «рельса» таймлайна --- */
const railFill = document.getElementById('railFill');
const planSection = document.getElementById('plan');
if (railFill && planSection && !reduced) {
  const fill = () => {
    const r = planSection.getBoundingClientRect();
    const vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.65 - r.top) / r.height));
    railFill.style.height = (p * 100).toFixed(2) + '%';
  };
  addEventListener('scroll', fill, { passive: true });
  fill();
} else if (railFill) {
  railFill.style.height = '100%';
}

/* --- анимация счётчиков (с поддержкой дробных) --- */
const counters = document.querySelectorAll('[data-count]');
const fmt = (v, d) => d > 0 ? v.toFixed(d).replace('.', ',') : String(Math.round(v));
const animate = (el) => {
  const target = parseFloat(el.dataset.count);
  const d = parseInt(el.dataset.decimals || '0', 10);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  if (reduced) { el.textContent = prefix + fmt(target, d) + suffix; return; }
  const t0 = performance.now();
  const dur = 1400;
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = prefix + fmt(target * eased, d) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animate(e.target); cio.unobserve(e.target); } });
}, { threshold: 0.6 });
counters.forEach(el => cio.observe(el));

/* --- активация шагов таймлайна --- */
const sio = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); sio.unobserve(e.target); } });
}, { threshold: 0.5 });
document.querySelectorAll('.step').forEach(el => sio.observe(el));

/* --- хедер затемняется после хиро --- */
const top = document.querySelector('header.top');
addEventListener('scroll', () => {
  top.style.background = scrollY > 40
    ? 'color-mix(in oklch, var(--bg) 88%, transparent)'
    : 'color-mix(in oklch, var(--bg) 72%, transparent)';
}, { passive: true });

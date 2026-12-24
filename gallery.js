// Для прозрачных иллюстраций после описания указаны фон и размер в ячейке.
const works = {
  a01: ['Превращение бронзовой монеты в серебряную'],
  a02: ['Пластиковая карта Сплита с брелоком'],
  a03: ['Новогодняя анимация на грузовике Яндекс Доставки'],
  a04: ['Снежный шар, фургон Яндекс Доставки и подарки'],
  a05: ['Манэки-нэко с золотой монетой'],
  a06: ['Возможности карты и вращающаяся монета'],
  a07: ['Сфера с меняющимися материалами'],
  a08: ['Изометрические колонны из синих кубов'],
  a09: ['Кошелёк с картой Про'],
  a10: ['Палетка теней превращается в карманное зеркало'],
  a11: ['Облако Mail — очистка памяти телефона'],
  a12: ['Облако Mail — тающее мороженое «1 ТБ»'],
  c01: ['Письмо о возможностях Почты в тёмной теме'],
  c02: ['Порядок в файлах Облака'],
  c03: ['Перенос файлов в Облако'],
  c04: ['Бар CommunITy команды VK с переливающимися кольцами'],
  c05: ['Загрузка файлов в Облако'],
  c06: ['Бар CommunITy команды VK с объёмным цветком'],
  c07: ['Галерея Облака в тёмной теме'],
  c08: ['Баннер Облака об освобождении памяти телефона'],
  c09: ['Баннер о работе с текстом в Заметках'],
  c10: ['Карточка Заметок Mail'],
  c11: ['Галерея Облака для iOS в светлой теме'],
  c12: ['Мгновенные уведомления Почты'],
  c13: ['Письмо об автоплатеже в Облаке'],
  c14: ['Письмо о дополнительном терабайте в Облаке'],
  c15: ['Баннер Яндекс Банка об оплате кредита картой Яндекс Пэй'],
  c16: ['Mail Space — дополнительный терабайт бесплатно на год'],
  i01: ['Чёрный кошелёк с розовыми картами', '#f4eff9', 76],
  i02: ['Надувной фламинго в огне', '#ffedec', 80],
  i03: ['Платёжный терминал', '#eef0f1', 82],
  i04: ['Автоплатёж и батарейка', '#f1eff8', 85],
  i05: ['Кошелёк с отметкой об оплате', '#f2f4ee', 78],
  i06: ['Яндекс Пэй на телефоне', '#f5f2fb', 72],
  i07: ['Синее надувное облако', '#ecf1ff', 90],
  i08: ['Папки с документами', '#f4f1ef', 85],
  i09: ['Коллекция иконок на чёрном фоне'],
  i10: ['Облако со стикерами', '#edf6fa', 98],
  i11: ['Связка ключей с брелоком Плюса', '#f1ecf8', 78],
  i12: ['Карта Сплита в коробке Маркета', '#fff4df', 83],
  i13: ['Карта Сплита и инструменты для ремонта', '#f1f6e8', 83],
  i14: ['Роутер со светящимися индикаторами', '#e9ecf0', 76],
  i15: ['Робот-доставщик с флажком', '#f2f2f2', 77],
  i16: ['Робот-доставщик с открытым отсеком', '#ffe8e2', 77],
  i17: ['Снежный шар с логотипом Яндекса', '#edf3fc', 78],
  i18: ['Розовое мороженое в форме надписи «1 ТБ»'],
  i19: ['Брелок с файлами PPT и XLS'],
  i20: ['Монеты в равновесии на камнях', '#f8f2ed', 76],
  i21: ['Корзина продуктов с картой Плюса', '#fdf0eb', 74],
  i22: ['Магнит, карта и монеты', '#edf0fd', 78],
  i23: ['Свинья-копилка с молотком', '#ffedf1', 79],
  i24: ['Подарок и бонусы Плюса', '#f5f1fc', 76],
  i25: ['Надувная синяя подарочная коробка', '#e6edff', 79],
  i26: ['Чемодан с вещами и картой Яндекс Пэй', '#f1effc', 98],
  i27: ['Кошелёк с картами и монеты на синем парашюте', '#f2f3f6', 76],
};

// Общая лента сочетает работы из разных разделов.
const rows = [
  ['a05', 'i25'], ['i02', 'a08'],
  ['c06'],
  ['i15', 'i16'],
  ['a10', 'i27'],
  ['c15'],
  ['c02', 'c03', 'c05'],
  ['a04', 'a03'],
  ['i17', 'i11'], ['i12', 'i13'], ['a01', 'i01'],
  ['a02', 'a06', 'a09'],
  ['i06', 'i03'], ['i23', 'i14'],
  ['c16', 'c08', 'c09', 'c10'],
  ['i07', 'i10'], ['i19', 'i18'], ['a07', 'i24'],
  ['i09'],
  ['c07', 'c01', 'c11'],
  ['a11', 'a12'],
  ['i04', 'i05'], ['i21', 'i08'],
  ['c04'],
  ['i20', 'i22'],
  ['c13', 'c12', 'c14'],
  ['i26'],
];

// Внутри разделов у работ свои пары и порядок показа.
const layouts = {
  all: rows,
  animation: [
    ['a05', 'a08'], ['a11', 'a12'], ['a10', 'a01'], ['a04', 'a03'],
    ['a02', 'a06', 'a09'], ['a07'],
  ],
  '3d': [
    ['i25', 'i02'], ['i15', 'i16'], ['i17', 'i11'],
    ['i12', 'i13'], ['i27', 'i01'], ['i06', 'i03'],
    ['i09'],
    ['i23', 'i14'], ['i07', 'i10'], ['i19', 'i18'],
    ['i04', 'i05'], ['i21', 'i08'], ['i20', 'i22'], ['i24', 'i26'],
  ],
  design: rows.filter(row => row[0].startsWith('c')),
};

const gallery = document.querySelector('#gallery');
const nav = document.querySelector('nav');
const filters = [...nav.querySelectorAll('a')];
const viewer = document.querySelector('dialog');
const stage = viewer.querySelector('.stage');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let currentCategory;
let order;
let index;

// Не загружать видео за пределами экрана и останавливать их под просмотрщиком.
const visible = new Set();
function updatePlayback() {
  for (const video of visible) {
    if (viewer.open || document.hidden || reducedMotion.matches) video.pause();
    else video.play().catch(() => {}); // При запрете автозапуска остаётся обложка.
  }
}
const observer = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting && target.isConnected) visible.add(target);
    else {
      target.pause();
      visible.delete(target);
    }
  }
  updatePlayback();
});
document.addEventListener('visibilitychange', updatePlayback);
reducedMotion.addEventListener('change', updatePlayback);

function media(id, full = false) {
  const path = 'media/' + id;
  if (id.startsWith('a')) {
    const video = document.createElement('video');
    if (id === 'a07') video.className = 'sphere';
    video.muted = video.defaultMuted = video.loop = video.playsInline = true;
    video.preload = 'none';
    video.poster = path + '.webp';
    video.src = path + '.mp4';
    video.setAttribute('aria-label', works[id][0]);
    if (full) {
      video.controls = true;
      video.autoplay = true;
    } else observer.observe(video);
    return video;
  }
  const image = new Image();
  image.alt = works[id][0];
  image.loading = full || order.indexOf(id) < 2 ? 'eager' : 'lazy';
  image.src = path + '.webp';
  return image;
}

function tile(id) {
  const [description, paper, size] = works[id];
  const button = document.createElement('button');
  button.className = 'work';
  button.dataset.id = id;
  button.setAttribute('aria-label', 'Открыть — ' + description);
  if (paper) button.style.setProperty('--paper', paper);
  if (size) button.style.setProperty('--size', size + '%');
  button.append(media(id));
  button.onclick = () => {
    viewer.showModal();
    updatePlayback();
    show(order.indexOf(id));
  };
  return button;
}

function render() {
  const active = filters.find(link => link.hash === location.hash) || filters[0];
  const category = active.hash.slice(1);
  if (category === currentCategory) return;
  if (viewer.open) viewer.close();
  observer.disconnect();
  visible.forEach(video => video.pause());
  visible.clear();
  for (const link of filters) {
    if (link === active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  const layout = layouts[category];
  order = layout.flat();
  gallery.replaceChildren(...layout.map(ids => {
    const row = document.createElement('div');
    row.className = 'row';
    if (ids.length === 1) row.classList.add('wide');
    if (ids[0] === 'c16') {
      row.classList.add('mail');
      const banners = document.createElement('div');
      banners.className = 'banners';
      banners.append(...ids.slice(1).map(tile));
      row.append(tile(ids[0]), banners);
      return row;
    }
    if (ids.length === 3) row.classList.add('phones');
    if (ids[0] === 'a04') row.classList.add('delivery');
    if (ids[0] === 'a11') row.classList.add('cloud');
    row.append(...ids.map(tile));
    return row;
  }));
  if (currentCategory) gallery.classList.add('enter');
  currentCategory = category;
}

window.addEventListener('hashchange', render);
render();
if (location.hash === '#contacts') document.querySelector('footer').scrollIntoView({ behavior: 'instant' });
else if (filters.some(link => link.hash === location.hash)) nav.scrollIntoView({ behavior: 'instant' });

// При переходе к контактам сохраняем ссылку на выбранную категорию.
for (const link of document.querySelectorAll('header a')) {
  link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.querySelector(link.hash).scrollIntoView();
  };
}

function show(next) {
  index = (next + order.length) % order.length;
  const id = order[index];
  viewer.style.setProperty('--paper', works[id][1] || '#fff');
  stage.replaceChildren(media(id, true));
}
viewer.querySelector('.close').onclick = () => viewer.close();
viewer.querySelector('.prev').onclick = () => show(index - 1);
viewer.querySelector('.next').onclick = () => show(index + 1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1));
  }
};
viewer.onclose = () => {
  stage.replaceChildren();
  updatePlayback();
};

let touch;
stage.ontouchstart = event => { touch = event.touches.length === 1 ? event.touches[0] : null; };
stage.ontouchend = event => {
  if (!touch) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - touch.clientX;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - touch.clientY)) {
    show(index + (dx > 0 ? -1 : 1));
  }
  touch = null;
};
stage.onclick = event => {
  if (event.target.tagName !== 'VIDEO') viewer.close();
};

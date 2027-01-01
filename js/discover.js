const categories = [...document.querySelectorAll('.categories button')];
const sortMenu = document.querySelector('.toolbar select');
const catalog = document.querySelector('.catalog');
const empty = document.querySelector('.empty');
const cardTemplate = document.querySelector('#challenge');
const orders = {
  updated: (a,b) => b.date.localeCompare(a.date),
  popular: (a,b) => b.people - a.people,
  name: (a,b) => a.name.localeCompare(b.name,'ko')
};
let selected = categories[0];

function appCard(app) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  card.href = './tasks.html?demo=' + app.id + '#generate';
  card.querySelector('.category').textContent = app.category;
  card.querySelector('.hot').hidden = !app.hot;
  card.querySelector('.app-name').textContent = app.name;
  card.querySelector('.cover img').src = 'assets/' + app.id + '.png';
  card.querySelector('.people span').textContent = app.people + '명 참여';
  const date = card.querySelector('time');
  date.dateTime = app.date;
  date.textContent = app.date.replaceAll('-', '.') + ' 업데이트';
  return card;
}

function renderCatalog() {
  categories.forEach(button => button.setAttribute('aria-pressed', button === selected));
  const apps = appCatalog.filter(app => selected === categories[0] ||
    (app.group || app.category) === selected.textContent);
  const order = orders[sortMenu.value];
  if (order) apps.sort(order);
  catalog.replaceChildren(...apps.map(appCard));
  empty.hidden = apps.length > 0;
  catalog.parentElement.scrollTop = 0;
  history.replaceState({category:selected.textContent,sort:sortMenu.value}, '');
}

categories.forEach(button => button.addEventListener('click', () => {
  selected = button;
  renderCatalog();
}));
sortMenu.addEventListener('change', renderCatalog);
empty.querySelector('button').addEventListener('click', () => {
  categories[0].click();
  categories[0].focus();
});
if (history.state) {
  selected = categories.find(button => button.textContent === history.state.category) || categories[0];
  sortMenu.value = history.state.sort || 'recent';
}
renderCatalog();

// 03번 프레임의 예시 진행률. 실제 과제 데이터 연결 시 이 목록을 교체한다.
const challenges = [
  { name: '네이버지도', icon: 'naver', category: '지도/교통', hot: true, percent: mapSeason.percent, date: '2024.06.08' },
  ...appCatalog.filter(app => app.completed != null).map(app => ({
    ...app, icon:app.id, percent:app.completed / 4 * 100, date:app.date.replaceAll('-', '.')
  }))
];

const list = document.querySelector('.app-list');
const template = document.querySelector('#challenge');
const filters = document.querySelectorAll('[data-filter]');

for (const app of challenges) {
  const card = template.content.firstElementChild.cloneNode(true);
  const done = app.percent === 100;
  const status = done ? '도전 완료' : '진행 중';
  const date = '최종 수정일:  ' + app.date;
  card.dataset.status = done ? 'done' : 'active';
  card.querySelector('.category').textContent = app.category;
  card.querySelector('.hot').hidden = !app.hot;
  card.querySelector('.app-name').textContent = app.name;
  card.querySelector('img').src = 'assets/' + app.icon + '.png';
  card.querySelector('.status').textContent = status;
  card.querySelector('.percent').textContent = app.percent + '%';
  card.querySelector('progress').value = app.percent;
  card.querySelector('.date').textContent = date;
  card.href = app.icon === 'naver' ? './tasks.html' : './tasks.html?resume=' + app.icon;
  list.append(card);
}

for (const button of filters) {
  const filter = button.dataset.filter;
  const matches = card => filter === 'all' || card.dataset.status === filter;
  button.dataset.label = button.textContent;
  button.textContent += ' ' + [...list.children].filter(matches).length;
  button.addEventListener('click', () => {
    for (const item of filters) item.setAttribute('aria-pressed', String(item === button));
    for (const card of list.children) card.hidden = !matches(card);
  });
}

function updateChallenge() {
  const card = list.firstElementChild;
  const percent = mapSeason.percent;
  card.dataset.status = percent === 100 ? 'done' : 'active';
  card.querySelector('.status').textContent = percent === 100 ? '도전 완료' : '진행 중';
  card.querySelector('.percent').textContent = percent + '%';
  card.querySelector('progress').value = percent;
  if (submissions.size) {
    const date = new Date(Math.max(...Array.from(submissions.values(), work => work.time)));
    card.querySelector('.date').textContent = '최종 수정일:  ' +
      [date.getFullYear(), date.getMonth()+1, date.getDate()].map(n=>String(n).padStart(2,'0')).join('.');
  }
  filters.forEach(button => {
    const key = button.dataset.filter;
    const count = [...list.children].filter(el=>key === 'all' || el.dataset.status === key).length;
    button.textContent = button.dataset.label + ' ' + count;
  });
  document.querySelector('[data-filter][aria-pressed=true]').click();
}
window.addEventListener('ditto-progress', updateChallenge);
updateChallenge();

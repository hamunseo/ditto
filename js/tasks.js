const deck = document.querySelector('.deck');
const slots = [];

function renderTasks(season) {
  const { tasks, submittedIds, completed } = season;
  document.querySelector('#completed').textContent = completed + ' / ' + tasks.length;
  document.querySelector('.segments').replaceChildren(...tasks.map((_, i) => {
    const part = document.createElement('i');
    part.classList.toggle('filled', i < completed);
    return part;
  }));
  deck.replaceChildren();
  slots.length = 0;
  tasks.forEach((task, i) => {
    const slot = document.querySelector('#task').content.firstElementChild.cloneNode(true);
    const done = submittedIds.has(task.id);
    slot.dataset.icon = task.icon;
    slot.classList.toggle('done', done);
    slot.querySelector('.kind').textContent = task.kind;
    slot.querySelector('strong').textContent = task.title;
    slot.querySelector('.illustration').src = 'assets/tasks/' + task.icon + '.png';
    slot.querySelector('.action span').textContent = done ? '도전완료' : '도전하기';
    slot.querySelector('.action img').src = 'assets/tasks/' + (done ? 'check' : 'arrow') + '.png';
    slot.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'touch') highlight(i);
    });
    slot.addEventListener('focus', () => {
      if (slot.matches(':focus-visible')) highlight(i);
    });
    slot.addEventListener('click', () => {
      highlight(-1);
      if (examples && !resumedApp) return showPreview(task.title.replace('\n', ' '), task.issue);
      openEvidence(task, season.submittedIds.has(task.id), slot);
    });
    slots.push(slot);
    deck.append(slot);
  });
}

// 버튼 영역은 고정하고 안쪽 카드만 움직여 경계에서 호버가 반복되는 현상을 방지한다.
function highlight(index) {
  slots.forEach((slot, i) => {
    const distance = i - index;
    slot.classList.toggle('picked', i === index);
    const offset = index < 0 ? 0 : Math.sign(distance) * (Math.abs(distance) === 1 ? 6 : 2);
    slot.style.setProperty('--push', offset + '%');
  });
}

deck.addEventListener('pointerleave', () => highlight(-1));
deck.addEventListener('focusout', () => highlight(-1));
window.addEventListener('blur', () => highlight(-1));
renderTasks(mapSeason);
window.addEventListener('ditto-progress', () => renderTasks(mapSeason));

const dialog = document.querySelector('dialog[aria-labelledby="preview-title"]');
const heading = document.querySelector('#preview-title');
const content = document.querySelector('#preview-content');

function showComingSoon() {
  dialog.classList.add('coming-soon');
  heading.textContent = '아직 준비 중인 기능이에요';
  const confirm = document.createElement('button');
  confirm.textContent = '확인';
  confirm.addEventListener('click', () => dialog.close());
  content.replaceChildren(confirm);
  dialog.showModal();
  confirm.focus();
}

function showPreview(title, ...rows) {
    dialog.classList.remove('coming-soon');
    heading.textContent = title;
    content.replaceChildren(...rows.map(text => {
      const row = document.createElement('p');
      row.textContent = text;
      return row;
    }));
    dialog.showModal();
}

document.querySelectorAll('[data-view]').forEach(button => {
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    if (button.dataset.view === 'alerts') showPreview('알림', '새로운 알림이 없어요.');
    else showComingSoon();
  });
});

dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

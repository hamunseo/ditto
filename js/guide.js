const guide = document.querySelector('#guide');
const taskList = document.querySelector('.tasks');
const brief = evidence.querySelector('.brief');
const choices = guide.querySelector('.choices');
let guideTask;
let selectedIndex;

function guideRow(label, value) {
  const row = document.createElement('div');
  const term = document.createElement('dt');
  term.textContent = label;
  const detail = document.createElement('dd');
  if (Array.isArray(value)) {
    const list = document.createElement('ul');
    for (const text of value) {
      const item = document.createElement('li');
      item.textContent = text;
      list.append(item);
    }
    detail.append(list);
  } else {
    detail.textContent = value;
  }
  row.append(term, detail);
  return row;
}

function selectStrategy(index) {
  const option = taskStrategies[guideTask.id][index];
  selectedIndex = index;
  [...choices.children].forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  const rows = guide.querySelector('.strategy-rows');
  rows.replaceChildren(
    guideRow('해결전략', option.strategy),
    guideRow('추천 UI', option.ui),
    guideRow('참고사례', option.examples)
  );
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rows.animate([{opacity:.45, transform:'translateY(4px)'}, {opacity:1, transform:'none'}], {duration:180});
  }
  if (!submission.hidden) return;
  history.replaceState(history.state, '', '#guide/' + guideTask.id + '/' + (index + 1));
}

function showGuide(task, index) {
  if (evidence.open) {
    history.replaceState({fromReview:true}, '', location.href);
    evidence.close();
  }
  guideTask = task;
  taskList.hidden = true;
  guide.hidden = false;
  guide.scrollTop = 0;
  guide.dataset.kind = task.kind;
  document.body.classList.add('guiding');
  document.title = task.title.replace('\n', ' ') + ' | UX 전략 | Ditto!';
  // 04-2에서 사용한 과제 카드를 그대로 옮긴다.
  guide.querySelector('.task-copy').append(brief);
  fillBrief(brief, task);
  if (resumedApp) {
    const [strategy, ui, examples] = sampleGuides[resumedApp.id][task.id];
    taskStrategies[task.id] = [{strategy, ui, examples}];
    guide.querySelector('.sheet h2').textContent = '[' + resumedApp.name + ' UX/UI 개선 가이드]';
  }
  const {problems, needs} = reviewExamples[task.id];
  guide.querySelector('.context-rows').replaceChildren(
    guideRow('과제', brief.querySelector('h2').textContent),
    guideRow('문제점', problems),
    guideRow('사용자 니즈', needs)
  );
  choices.replaceChildren(...taskStrategies[task.id].map((option, i) => {
    const button = document.createElement('button');
    const number = document.createElement('span');
    number.textContent = i + 1;
    button.append(number, document.createTextNode(option.strategy));
    button.addEventListener('click', () => selectStrategy(i));
    return button;
  }));
  selectStrategy(index);
  if (submission.hidden) guide.querySelector('h1').focus({preventScroll:true});
}

function returnToTask() {
  const task = guideTask;
  guideTask = null;
  guide.hidden = true;
  taskList.hidden = false;
  document.body.classList.remove('guiding');
  document.title = document.querySelector('#season-title').textContent + ' | Ditto!';
  reviewList.before(brief);
  const slot = slots[mapSeason.tasks.indexOf(task)];
  slot.focus({preventScroll:true});
  openEvidence(task, mapSeason.submittedIds.has(task.id), slot);
}

async function syncGuide() {
  if (examples && !resumedApp) return;
  await workReady;
  const [, stage, id, choice] = location.hash.match(/^#(guide|submit|result)\/([a-z]+)(?:\/([1-3]))?$/) || [];
  const task = mapSeason.tasks.find(item => item.id === id);
  if (resumedApp && stage && (stage !== 'result' || !getSubmission(id))) {
    history.replaceState(null, '', location.pathname + location.search);
    if (guideTask) {
      setSubmissionMode(false);
      returnToTask();
    }
    return;
  }
  if (dialog.open) dialog.close();
  const editing = task && stage !== 'guide';
  setSubmissionMode(!!editing);
  if (task && taskStrategies[id]) {
    const saved = getSubmission(id);
    const viewing = stage === 'result' && !!saved;
    showGuide(task, viewing ? saved.index : Number(choice || 2) - 1);
    if (editing) showSubmission(task, viewing);
  }
  else if (guideTask) returnToTask();
}

guide.querySelector('.back-to-review').addEventListener('click', () => {
  if (!submission.hidden) {
    if (submission.dataset.viewing === 'true') {
      history.replaceState(null, '', location.pathname + location.search);
      setSubmissionMode(false);
      returnToTask();
    } else if (history.state?.fromGuide) history.back();
    else {
      history.replaceState(null, '', '#guide/' + guideTask.id + '/' + (selectedIndex + 1));
      syncGuide();
    }
    return;
  }
  if (history.state?.fromReview) history.back();
  else {
    history.replaceState(null, '', location.pathname + location.search);
    returnToTask();
  }
});
guide.querySelector('.next-step').addEventListener('click', () => {
  history.pushState({fromGuide:true}, '', '#submit/' + guideTask.id + '/' + (selectedIndex + 1));
  syncGuide();
});

// 브라우저 확대율과 무관하게 640px 너비의 카드를 2배 해상도로 그린다.
async function guidePNG(sheet) {
  await Promise.all([400, 600].map(weight => document.fonts.load(weight + ' 19px Pretendard', '가이드')));
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const font = '19px Pretendard, "Malgun Gothic", sans-serif';
  ctx.font = font;

  function wrap(text, width) {
    const lines = [];
    let line = '';
    for (const word of text.trim().split(/\s+/)) {
      const next = line ? line + ' ' + word : word;
      if (ctx.measureText(next).width <= width) {
        line = next;
        continue;
      }
      if (line) lines.push(line);
      line = '';
      for (const char of word) {
        if (ctx.measureText(line + char).width > width) {
          lines.push(line);
          line = '';
        }
        line += char;
      }
    }
    lines.push(line);
    return lines;
  }

  const rows = [...sheet.querySelectorAll('dl > div')].map(row => {
    const items = [...row.querySelectorAll('li')];
    const lines = items.length
      ? items.flatMap(item => wrap(item.textContent, 402).map((text,i) => ({text, indent:16, bullet:i === 0})))
      : wrap(row.querySelector('dd').textContent, 418).map(text => ({text, indent:0}));
    return {label:row.querySelector('dt').textContent, lines, height:Math.max(38, lines.length * 27)};
  });
  const gap = 32;
  const height = 160 + rows.reduce((sum, row) => sum + row.height + gap, 0) + 14;
  canvas.width = 1280;
  canvas.height = height * 2;
  ctx.scale(2, 2);
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 640, height);
  ctx.fillStyle = '#444';
  ctx.font = '600 35px Pretendard, "Malgun Gothic", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(sheet.querySelector('h2').textContent, 320, 69, 568);
  ctx.fillStyle = '#eae7ff';
  ctx.fillRect(36, 120, 568, 6);
  let y = 160;
  for (const row of rows) {
    ctx.font = '600 ' + font;
    const width = ctx.measureText(row.label).width + 32;
    ctx.fillStyle = '#9188f2';
    ctx.beginPath();
    ctx.roundRect(36, y, width, 38, 19);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.fillText(row.label, 36 + width / 2, y + 19);
    ctx.fillStyle = '#444';
    ctx.textAlign = 'left';
    ctx.font = font;
    row.lines.forEach(({text, indent, bullet}, i) => {
      const baseline = y + 19 + i * 27;
      if (bullet) ctx.fillText('•', 186, baseline);
      ctx.fillText(text, 186 + indent, baseline);
    });
    y += row.height + gap;
  }
  return new Promise((resolve, reject) => canvas.toBlob(blob => {
    if (blob) resolve(blob);
    else reject(new Error('PNG 변환 실패'));
  }, 'image/png'));
}

const downloadGuide = guide.querySelector('.download');
downloadGuide.setAttribute('aria-label', '가이드 PNG 이미지 다운로드하기');
downloadGuide.addEventListener('click', async () => {
  const title = brief.querySelector('h2').textContent;
  const filename = 'Ditto_' + (resumedApp?.name || '네이버지도') + '_' + title + '_전략' + (selectedIndex + 1) + '.png';
  const sheet = guide.querySelector('.sheet').cloneNode(true);
  downloadGuide.disabled = true;
  try {
    const url = URL.createObjectURL(await guidePNG(sheet));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  } catch (error) {
    console.error(error);
    showPreview('이미지를 저장하지 못했어요', '잠시 후 다시 시도해 주세요.');
  } finally {
    downloadGuide.disabled = false;
  }
});
window.addEventListener('hashchange', syncGuide);
syncGuide();

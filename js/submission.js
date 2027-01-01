const submission = document.querySelector('#submission');
const filePicker = submission.querySelector('#artwork');
const dropArea = submission.querySelector('.upload-box');
const pickArt = submission.querySelector('.pick-image');
const previewArt = submission.querySelector('.art-preview');
const removeArt = submission.querySelector('.remove-art');
const explanation = submission.querySelector('textarea');
const submitInfo = submission.querySelector('.submit-info');
const sendWork = document.querySelector('.send-work');
const editWork = document.querySelector('.edit-work');
const drafts = new Map();
let artURL;
let loadVersion = 0;
let saving = false;

function setSubmissionMode(active) {
  document.body.classList.toggle('submitting',active);
  submission.hidden = !active;
  document.querySelector('.guide-work').hidden = active;
  document.querySelector('.next-step').hidden = active;
  sendWork.hidden = editWork.hidden = true;
  loadVersion++;
  if (artURL) URL.revokeObjectURL(artURL);
}

function statusText(text, error=false) {
  submitInfo.classList.toggle('error',error);
  submitInfo.textContent = text;
}

function renderImage(file) {
  if (artURL) URL.revokeObjectURL(artURL);
  previewArt.hidden = !file;
  submission.querySelector('.add-art').hidden = !!file;
  removeArt.hidden = !file || explanation.readOnly;
  if (file) {
    artURL = typeof file === 'string' ? null : URL.createObjectURL(file);
    previewArt.src = artURL || file;
  } else previewArt.removeAttribute('src');
}

function showSubmission(task, viewing) {
  const saved = getSubmission(task.id);
  if (!drafts.has(task.id)) drafts.set(task.id,{image:saved?.image, description:saved?.description || ''});
  const data = viewing ? saved : drafts.get(task.id);
  submission.dataset.viewing = String(viewing);
  document.title = (viewing ? '제출 결과' : '결과물 제출') + ' | Ditto!';
  sendWork.hidden = viewing;
  sendWork.disabled = saving;
  sendWork.textContent = saved ? '수정 제출하기' : '제출하기';
  editWork.hidden = !viewing || !!resumedApp;
  filePicker.disabled = viewing;
  pickArt.disabled = viewing;
  explanation.readOnly = viewing;
  explanation.value = data.description;
  explanation.placeholder = {
    save:'예) 목록마다 용도를 표시해 저장할 곳을 쉽게 고를 수 있게 했어요.',
    location:'예) 지도에 핀을 표시해 선택한 위치를 바로 확인할 수 있게 했어요.',
    arrival:'예) 하차 알림을 받을 시점을 직접 고를 수 있게 했어요.',
    review:'예) 한 번 거절한 장소의 리뷰 요청을 끌 수 있게 했어요.'
  }[task.id];
  explanation.setCustomValidity('');
  submission.querySelector('label').textContent = viewing ? '제출한 이미지' : '이미지 업로드';
  submission.querySelector('.field-title span').textContent = viewing
    ? (saved.sample ? '도전 완료 · 예시 제출물' : '도전 완료 · ' + new Date(saved.time).toLocaleDateString('ko-KR'))
    : '과제의 해결 과정을 보여 주는 이미지를 올려 주세요.';
  statusText(viewing && !saved.sample ? '이 브라우저에 제출한 결과물이에요.' : '');
  renderImage(data.image);
  submission.querySelector('label').focus({preventScroll:true});
}

async function chooseArtwork(file) {
  if (!file || explanation.readOnly || saving) return;
  const version = ++loadVersion;
  sendWork.disabled = true;
  const url = URL.createObjectURL(file);
  try {
    if (!['image/png','image/jpeg','image/webp'].includes(file.type)) throw Error();
    const image = new Image();
    image.src = url;
    await image.decode();
    if (version !== loadVersion) return;
    drafts.get(guideTask.id).image = file;
    renderImage(file);
    statusText('이미지를 누르면 교체할 수 있어요. 제출물은 이 브라우저에만 저장돼요.');
  } catch {
    if (version === loadVersion) statusText('이미지를 열 수 없어요. PNG, JPG, WebP 파일을 선택해 주세요.', true);
  } finally {
    URL.revokeObjectURL(url);
    if (version === loadVersion) sendWork.disabled = false;
  }
}

pickArt.onclick = () => filePicker.click();
filePicker.onchange = () => {
  chooseArtwork(filePicker.files[0]);
  filePicker.value = '';
};
removeArt.onclick = () => {
  if (saving) return;
  loadVersion++;
  sendWork.disabled = false;
  drafts.get(guideTask.id).image = null;
  renderImage(null);
  statusText('새 이미지를 선택해 주세요.');
  pickArt.focus();
};
dropArea.ondragover = event => {
  event.preventDefault();
  if (!explanation.readOnly) dropArea.classList.add('dragging');
};
dropArea.ondragleave = () => dropArea.classList.remove('dragging');
dropArea.ondrop = event => {
  event.preventDefault();
  dropArea.classList.remove('dragging');
  if (explanation.readOnly) return;
  if (event.dataTransfer.files.length !== 1) return statusText('이미지를 한 장만 올려 주세요.', true);
  chooseArtwork(event.dataTransfer.files[0]);
};
explanation.oninput = () => {
  explanation.setCustomValidity('');
  drafts.get(guideTask.id).description = explanation.value;
};
editWork.onclick = () => {
  history.replaceState(null, '', '#submit/' + guideTask.id + '/' + (selectedIndex+1));
  syncGuide();
};

submission.onsubmit = async event => {
  event.preventDefault();
  if (saving || sendWork.disabled || explanation.readOnly) return;
  const id = guideTask.id;
  const draft = drafts.get(id);
  if (!draft.image) {
    statusText('제출할 이미지를 먼저 선택해 주세요.',true);
    pickArt.focus();
    return;
  }
  if (!explanation.value.trim()) {
    explanation.setCustomValidity('과제 설명을 작성해 주세요.');
    explanation.reportValidity();
    return;
  }
  const record = {key:submissionKey(id), id, index:selectedIndex, image:draft.image,
    description:explanation.value.trim(), time:Date.now()};
  const route = location.hash;
  saving = sendWork.disabled = true;
  statusText('저장 중이에요…');
  try {
    await accessWork(record);
    rememberWork(record);
    window.dispatchEvent(new Event('ditto-progress'));
    drafts.delete(id);
    if (route !== location.hash) return;
    history.replaceState(null, '', '#result/' + id + '/' + (record.index+1));
    await syncGuide();
    statusText((demoApp ? '시연용 제출 완료 · 새로고침하면 초기화돼요. 완료한 과제 ' : '제출 완료 · 이 브라우저에 저장했어요. 완료한 과제 ') + mapSeason.completed + ' / ' + mapSeason.tasks.length);
  } catch {
    statusText('저장하지 못했어요. 브라우저 저장 공간과 사이트 데이터 설정을 확인해 주세요.',true);
  } finally {
    saving = sendWork.disabled = false;
  }
};

// 03~06이 공유하는 시즌 데이터
const mapSeason = {
  id: 'naver-map-01',
  tasks: [
    { id:'save', icon:'question', kind:'학습용이성', title:'즐겨찾기와 저장\n기능 구분 개선',
      issue:'처음 쓰는 사용자는 즐겨찾기와 저장의 차이를 파악하기 어려워요.' },
    { id:'location', icon:'clock', kind:'사용효율성', title:'위치 선택\n인터랙션 개선',
      issue:'정확한 주소를 몰라도 지도에서 원하는 지점을 바로 선택하고 싶어요.' },
    { id:'arrival', icon:'warning', kind:'적은 오류', title:'하차 알림 시점\n최적화',
      issue:'하차 알림을 놓치지 않도록 알림이 울리는 시점을 조정하고 싶어요.' },
    { id:'review', icon:'stars', kind:'만족도', title:'반복적인 리뷰\n요청 최소화',
      issue:'반복되는 리뷰 요청 때문에 지도 이용 흐름이 끊겨요.' }
  ],
  submittedIds: new Set(['arrival']),
  get completed() {
    return this.tasks.filter(task => this.submittedIds.has(task.id)).length;
  },
  get percent() {
    return Math.round(100 * this.completed / this.tasks.length);
  }
};

const submissions = new Map();
const submissionKey = id => mapSeason.id + '/' + id;
function accessWork(record) {
  // 07에서 시작한 시연은 저장소를 열지 않고 현재 화면에서만 진행한다.
  if (typeof demoApp !== "undefined" && demoApp) return Promise.resolve([]);
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('ditto-work', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('submissions', {keyPath:'key'});
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction('submissions', record ? 'readwrite' : 'readonly');
      const store = tx.objectStore('submissions');
      const op = record ? store.put(record) : store.getAll();
      tx.oncomplete = () => resolve(op.result);
      tx.onabort = () => reject(tx.error);
      db.close();
    };
  });
}

function rememberWork(record) {
  submissions.set(record.id, record);
  mapSeason.submittedIds.add(record.id);
}

async function loadWork() {
  try {
    const records = await accessWork();
    for (const record of records) {
      if (record.key === submissionKey(record.id)) rememberWork(record);
    }
    window.dispatchEvent(new Event('ditto-progress'));
  } catch (error) {
    console.warn('저장된 과제를 불러오지 못했어요.', error);
  }
}
const workReady = loadWork();
window.addEventListener('pageshow', event => { if (event.persisted) loadWork(); });

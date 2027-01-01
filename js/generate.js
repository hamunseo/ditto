// 04-0 피그마 리뷰와 04-2의 과제별 예시를 함께 표시한다.
const streamReviews = examples ? examples.map(([,text], i) => [i + 1, text]) : [
  [3,"즐겨찾기와 저장의 혼동스럽습니다. 기능과 인터페이스를 통일해주었으면 좋겠어요. 어떤곳은 즐겨찾기에서 찾야하고 어떤곳은 저장항목에서 찾아야 하고.. 심지어 즐겨찾기는 어디가 즐겨찾기인지도 헤깔립니다. 또 어떤건 저장으로 저장되고 어떤건 즐겨찾기로 저장되고 기준이 뭔가요? 왜 두개로 만들어서 두번씩이나 찾게 만드는지 이해가 안갑니다. 직관적인 방식으로 개선됐으면 좋겠습니다."],
  [4,"운전을 업으로하기에 네비를 자주이용하는데요. 네이버만의 강점은 확실히 있으나 최대의단점이 있어요 이것만 보완이되면 완벽한네비가 되지싶습니다. 1. 단속카메라(짭) 위치에 대해 타네비처럼 구분지어주시면 좋을것같구요 2. 화면 자동회전기능이 없어 불편합니다. 타네비는 다구현되어있거든요~ 이두가지면 네이버가짱입니다요"],
  [1,"네비가 중간 중간 너무 멈춤. 제한속도 구역에선 지혼자 속도가 올라가서 비상음 때문에 시끄러움. 지혼자 지도 동선 막움직임. 좀 개선좀 해야겠음 이라고 리뷰 썼는데 어떤문제인지 구체적으로 써달라거나 사진 첨부 해달라는데.. 운전하다 사진 찍다 죽으라고 이러는건지... 사진으로만 판단은 되는거고??"],
  [1,"안드로이드 오토에서 안되는 것들 개선좀해주세요 1. 안드로이드 오토에서 네비게이션 자체의 종료가안됩니다. 그래서 가끔 차량 자체 네비게이션을 키거나 다른 네비게이션을 켜야할경우 오디오가 겹쳐져서 꺼지지도않고 돌아버리겠네요. 2.안드로이드 오토에서 주행중에 갑작스럽게 목적지를 바꿔야 하는 경우가있는데 검색이아예안되요 진짜 짜증납니다. 주행중 검색이 안되는거면 음성명령으로라도 똑바로 되야하는데 음성명령으로 목적지 검색해서 목적지 설정하려고 누르면 운전중에는 목적지 설정이 안된다면서 정차후 다시 시도하라고 합니다 이거 제발 수정좀해주세요. 3.다른 목적지 또는 목적지로 가는도중에 경로추가가 안됩니다. 경로추가를 좀 할 수 있게 해주세요 티맵은 되는데 왜 이건안되나요? 중간에 주유소를가거나 전기차 충전을하거나 카페를 가야 할 일이있는데 중간에 경로 추가가 안됩니다. 그것도 똑똑하게 목적지까지 가는길에 경로추가가 되게좀해주세요."],
  [1,"잘 쓰고 있는데 그지같은 점이 한 두개가 아님. 생각나는 거만 적으면 일단 지하철역 같은 곳은 즐겨찾기 눌러도 내 즐겨찾기 항목에 추가도 안 되고 한 번에 찾을 수가 없음. 따로 교통수단 카테고리에 들어가줘야 있음. 즐겨찾기를 한 건데도 메인 검색에서 눌러 눌러 찾아가야 함. 그리고 그냥 지도에서 보고 싶은 거였는데 집이든 회사든 누르면 바로 경로찾기로 넘어감;;; 내가 자주 가는 장소는 고정이든 해서 맨 위에 기본으로 뜨게 만들고 싶은데 찾아봐도 딱히 없는 거 같고... 즐겨찾기를 더 고생해서 찾아야 함. 대체 확대 축소 버튼은 어딨나요.. 전에 있던 거 같은데 착각인가..... 여러모로 많이 불편해요"],
  [5,"잘 쓰고 있음. 단점은 버스는 예정시간 틀릴 때가 있다는 점, 리스트 만들어서 공유하면 공유받은 사람은 수정을 못한다는 점. 수정하려면 구글맵을 이용해야함. 네이버 지도에서 리스트 공유받은 사람 수정 허용 기능도 생겼으면 더 편리할 거 같네요."],
  [5,"사용하는데 약간의 불편함이 있어서 문의드립니다. 네비게이션 기능 관련해서 현재 '출발, 도착' 버튼만 있는데 '경유' 버튼도 만들어주세요. 물론 출발-도착만 해놓고 이후 페이지가 넘어갔을때 경유지 생성도 가능은 합니다. 다만, 여기서도 문제가 '검색'으로 찾던지 '지도에서 선택'으로 경유지를 설정해야하는데 이때, '지도에서 선택'시 즐겨찾기 해둔 장소를 눌러서 선택할수 있도록 해주세요. 아직은 굳이 지도확대해서 해당위치를 정확하게 가운데에 정렬해야 제가 원하는 곳을 경유지로 설정할 있다는점이 불편합니다."],
  [1,"음성 검색할 때 앱을 켜고 바로 하면 되는데 조금 지났다가 음성 검색 마이크 버튼 누르면 자꾸 오류가 나서 안됩니다. 그럴 때마다 앱을 다시 껐다 켜야 됩니다. 이 문제는 옛날부터 있었는데 그때는 어쩌다 한 번씩 가끔씩 그랬는데 최근 업데이트 후 더 심해져서 수시로 그럽니다. 문제 해결 부탁드립니다."],
  [5,"다른 어플에서 갈아타서 잘 사용하고 있습니다 아쉬운점 몇가지만 의견드려 보겠습니다. 1. 내비게이션에서 타 어플처럼 내차아이콘을 선택할수있는 옵션이 있었으면 좋겠습니다. 기본에 충실한 네이버지만 내차표시는 항상 둥근원안에 화살표 하나라서 식상하기도하고 젊은세대들도 많이 사용하는데 좀 올드합니다 2. 회전구간 진입시 좀더 큰 이미지로 상세히 표시가 됐으면 좋겠습니다 현재 이미지로는 헷갈리는 부분이 많습니다 이상 두가지이며 검토 부탁드리겠습니다."],
  ...Object.values(reviewExamples).flatMap(task => task.reviews)
];

const streams = document.querySelector('.streams');
const generateButton = document.querySelector('.generate-button');
let generationTimer;

function buildStreams() {
  const template = document.querySelector('#example').content.firstElementChild;
  for (let column = 0; column < 5; column++) {
    const lane = document.createElement('div');
    const track = document.createElement('div');
    const batch = document.createElement('div');
    track.className = 'review-track';
    batch.className = 'review-batch';
    for (let row = 0; row < 6; row++) {
      const [rating, text] = streamReviews[(column + row * 5) % streamReviews.length];
      const card = template.cloneNode(true);
      card.querySelector('.review-meta span span').textContent = rating;
      card.querySelector('.review-copy').textContent = text;
      batch.append(card);
    }
    // 두 묶음의 끝 여백까지 같아야 트랙의 절반이 정확히 한 주기가 된다.
    track.append(batch, batch.cloneNode(true));
    lane.append(track);
    streams.append(lane);
  }
}

function syncGenerator() {
  clearTimeout(generationTimer);
  const active = location.hash === '#generate';
  document.documentElement.classList.toggle('generating', active);
  generateButton.disabled = false;
  generateButton.querySelector('span').textContent = '과제 카드 생성하기';
  if (active && !streams.childElementCount) buildStreams();
}

generateButton.addEventListener('click', () => {
  if (generateButton.disabled) return;
  generateButton.disabled = true;
  generateButton.querySelector('span').textContent = '과제 카드 생성 중…';
  generationTimer = setTimeout(() => {
    if (location.hash !== '#generate') return;
    history.replaceState(null, '', location.href.split("#")[0]);
    syncGenerator();
    document.querySelector('#season-title').focus({preventScroll:true});
  }, 5000);
});

window.addEventListener('hashchange', syncGenerator);
window.addEventListener('pageshow', event => { if (event.persisted) syncGenerator(); });
syncGenerator();

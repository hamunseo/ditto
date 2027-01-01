// 07에서 들어왔을 때만 쓰는 시연 예시. 실제 수집한 리뷰와 구분한다.
const demoTasks = {
  kakao: [
    ['채팅방 알림\n설정 안내','채팅방 하나만 알림을 끄고 싶은데 전체 알림이 꺼질까 봐 망설였어요.'],
    ['대화 검색\n필터 개선','예전에 받은 링크를 찾으려는데 대화가 많아서 한참 위로 올렸어요.'],
    ['메시지 전송\n실수 방지','채팅방 이름이 비슷해서 다른 방에 사진을 잘못 보냈어요.'],
    ['친구 추천\n노출 조정','자주 연락하는 친구들을 먼저 볼 수 있으면 좋겠어요.']
  ],
  music: [
    ['보관함 추가\n방식 안내','좋아요와 보관함 추가가 어떻게 다른지 잘 모르겠어요.'],
    ['재생 순서\n편집 간소화','목록 맨 아래 곡을 다음 순서로 옮기려면 너무 오래 걸려요.'],
    ['재생목록\n삭제 취소','곡 하나만 빼려다가 목록 전체를 지워 버렸어요.'],
    ['추천곡 취향\n설정 개선','같은 노래가 계속 추천돼요. 새로운 가수도 만나고 싶어요.']
  ],
  webtoon: [
    ['대여와 소장\n차이 안내','결제 전에 언제까지 볼 수 있는지 쉽게 알고 싶어요.'],
    ['최근 본 회차\n탐색 개선','어디까지 읽었는지 기억이 안 나서 매번 회차를 하나씩 열어 봐요.'],
    ['중복 결제\n실수 방지','이미 대여한 회차인지 결제 직전에야 알아차렸어요.'],
    ['작품별 알림\n설정 개선','좋아하는 작품만 골라 새 회차 알림을 받고 싶어요.']
  ],
  carrot: [
    ['동네 인증\n절차 안내','이사 후에 새 동네로 바꾸는 방법을 한참 찾았어요.'],
    ['거래 장소\n공유 간소화','약속 장소를 말로 설명하려니 복잡해요. 지도에서 찍어 보내고 싶어요.'],
    ['거래 상태\n변경 취소','예약 중으로 바꾸려다가 실수로 거래 완료를 눌렀어요.'],
    ['키워드 알림\n범위 조정','찾는 물건과 관련 없는 알림이 너무 자주 와요.']
  ],
  korail: [
    ['좌석 유형\n안내 개선','처음 예매할 때 순방향과 역방향 좌석 표시가 헷갈렸어요.'],
    ['승차권 확인\n동선 단축','열차를 타기 직전에 예매한 승차권을 바로 찾고 싶어요.'],
    ['승차일 선택\n오류 방지','금요일로 생각하고 예매했는데 다음 주 금요일이었어요.'],
    ['매진 열차\n알림 개선','취소표가 나왔는지 계속 새로고침하는 게 힘들어요.']
  ],
  zigzag: [
    ['쿠폰 조건\n안내 개선','쿠폰을 받았는데 왜 적용할 수 없는지 모르겠어요.'],
    ['찜한 상품\n비교 간소화','찜한 옷의 가격과 배송일을 한 번에 비교하고 싶어요.'],
    ['주문 옵션\n오류 방지','색상을 바꾸면서 사이즈까지 바뀐 걸 모르고 주문했어요.'],
    ['맞춤 추천\n기준 개선','이미 구매한 옷이 계속 추천 목록에 보여요.']
  ],
  howmuch: [
    ['수당 계산\n기준 안내','주휴수당이 어떤 기준으로 계산됐는지 궁금해요.'],
    ['반복 근무\n입력 간소화','매주 같은 시간에 일하는데 하루씩 등록하기가 번거로워요.'],
    ['근무 중복\n입력 방지','같은 날짜에 근무를 두 번 넣었더니 급여가 이상하게 나왔어요.'],
    ['월별 급여\n비교 개선','지난달보다 얼마나 더 벌었는지 바로 보고 싶어요.']
  ]
};

const examples = demoApp && demoTasks[demoApp.id];
if (demoApp) {
  document.title = demoApp.name + ' 챌린지 | Ditto!';
  document.querySelectorAll('.generator-title img, .overview .app-icon').forEach(img => {
    img.src = 'assets/' + demoApp.id + '.png';
  });
  document.querySelectorAll('#generator-title, #season-title').forEach(title => {
    title.textContent = demoApp.name + ' 챌린지';
  });
  document.querySelectorAll('.season time').forEach(time => {
    time.dateTime = demoApp.date;
    time.textContent = demoApp.date.replaceAll('-', '.') + ' 업데이트';
  });
  mapSeason.submittedIds.clear();
  if (examples) {
    mapSeason.tasks.forEach((task, i) => {
      [task.title, task.issue] = examples[i];
      if (resumedApp && i < resumedApp.completed) mapSeason.submittedIds.add(task.id);
    });
    document.querySelector('.summary p').textContent = '예시 리뷰를 바탕으로 만든 과제 카드를 살펴보세요.';
    document.querySelector('.metrics strong').textContent = examples.length + '개';
    if (resumedApp) {
      document.querySelector('.metrics strong').textContent = examples.length * 3 + '개';
      document.querySelector('.notice').textContent = '시연용 예시 리뷰와 과제예요. 현재 앱의 화면이나 기능과 다를 수 있어요.';
    } else {
      document.querySelector('.notice').textContent = '시연용 과제예요. 내 챌린지에 등록되지 않아요.';
    }
  }
}

// 실제 리뷰 연동 전까지 화면 구성을 보여 주는 예시 데이터
const reviewExamples = {
  save: {
    problems: ['즐겨찾기와 저장의 차이가 명확하지 않음', '저장한 장소를 어디서 찾을지 알기 어려움'],
    needs: ['장소를 저장하기 전에 각 기능의 차이를 알고 싶음', '다시 방문할 장소를 한곳에서 찾고 싶음'],
    reviews: [
      [2, '친구가 알려준 맛집을 저장했는데 즐겨찾기에서 한참 찾았어요. 두 기능이 같은 건지 따로 관리되는 건지 처음 쓸 때는 잘 모르겠어요.'],
      [3, '자주 가는 곳이랑 여행 때 가 볼 곳을 구분하고 싶어요. 즐겨찾기랑 저장 중에 뭘 눌러야 하는지 몰라서 일단 둘 다 눌러 봤네요.'],
      [2, '어제 카페를 분명히 저장했는데 오늘 다시 보려니 어디로 들어가야 할지 모르겠어요. 저장할 때 어느 목록에 들어가는지 알려주면 좋겠어요.']
    ]
  },
  location: {
    problems: ['지도 위에서 직접 위치를 선택하기 어려워 검색으로 돌아가야 함', '주소가 없는 지점을 정확히 지정하기 어려움'],
    needs: ['검색 없이 지도에서 원하는 지점을 눌러 바로 위치를 확인하고 싶음', '출발지와 도착지를 원하는 곳에 지정하고 싶음'],
    reviews: [
      [1, '공원 입구에서 만나기로 했는데 공원 이름으로 검색하니 한가운데로 안내해요. 지도에 입구가 보이는데 그곳을 바로 목적지로 찍을 수 있으면 좋겠어요.'],
      [2, '지도를 확대해서 가려는 곳을 찾았는데 길찾기에 들어가니 다시 이름을 검색해야 하네요. 정확한 주소를 모르는 곳이라 한참 헤맸어요.'],
      [2, '지금 있는 곳에서 조금 떨어진 횡단보도부터 경로를 보고 싶었어요. 근처 건물을 검색하니 반대편 길에서 출발해서 매번 다시 설정하게 돼요.']
    ]
  },
  arrival: {
    problems: ['하차 알림이 늦게 울려 정류장을 지나침', '이동 상황에 따라 준비할 시간이 달라짐'],
    needs: ['내리기 전에 충분한 시간을 두고 알림을 받고 싶음', '알림을 받을 시점을 직접 정하고 싶음'],
    reviews: [
      [1, '버스가 정류장에 도착해서야 알림이 울렸어요. 짐을 챙기고 일어나려는데 이미 문이 닫혀서 다음 정류장에서 내렸네요.'],
      [2, '출근길에 사람이 많으면 뒷문까지 가는 데도 시간이 꽤 걸려요. 두 정거장 전에 미리 알려 주도록 직접 고를 수 있으면 좋겠어요.'],
      [2, '처음 가는 길이라 하차 알림을 켰는데 언제 울리는지 몰라서 계속 지도를 보고 있었어요. 알림을 켤 때 몇 분 전에 알려 주는지도 표시해 주세요.']
    ]
  },
  review: {
    problems: ['같은 장소의 리뷰 요청이 반복해서 나타남', '요청을 닫느라 지도 탐색 흐름이 끊김'],
    needs: ['한 번 거절한 장소의 요청은 다시 받지 않고 싶음', '편한 시간에 직접 리뷰를 작성하고 싶음'],
    reviews: [
      [2, '매일 들르는 카페인데 갈 때마다 리뷰를 남겨 달라고 떠요. 어제도 닫았는데 오늘 또 나와서 같은 곳은 한 번만 물어봤으면 해요.'],
      [1, '버스 시간을 급하게 확인하려고 지도를 열었는데 지난번에 다녀온 식당 리뷰부터 물어봐요. 바쁠 때는 이런 안내를 잠시 꺼 두고 싶어요.'],
      [3, '여행을 다녀오면 방문한 장소마다 리뷰 요청이 쌓여요. 나중에 사진을 정리하면서 한꺼번에 쓰고 싶은데 계속 알림을 지우게 되네요.']
    ]
  }
};

// 이어하기 시연 전용. 과제별로 문제점, 요구사항, 추가 리뷰 두 건을 연결한다.
const resumeBriefs = {
  korail: [
    ['좌석 배치도에서 열차 진행 방향을 파악하기 어려움','진행 방향과 좌석이 향하는 방향을 함께 확인하고 싶음','좌석 그림만 봐서는 어디가 열차 앞쪽인지 모르겠어요. 멀미 때문에 꼭 앞을 보고 타야 하거든요.','마주 보는 좌석을 고를 때 어느 쪽이 역방향인지 예매 전에 알려 주면 좋겠어요.'],
    ['예매 후 승차권을 다시 찾기까지 여러 단계를 거침','출발이 임박한 승차권을 홈에서 바로 열고 싶음','개찰구 앞에서 앱을 열었는데 예매하는 메뉴만 눈에 띄어서 승차권을 한참 찾았어요.','왕복으로 예매했더니 오늘 타는 표를 찾으려고 목록을 계속 넘기게 돼요.'],
    ['결제 화면에서 선택한 날짜와 요일이 눈에 띄지 않음','결제 전에 출발 날짜와 요일을 한눈에 확인하고 싶음','시간은 맞게 골랐는데 달이 바뀐 걸 몰랐어요. 결제할 때 날짜가 더 크게 보이면 좋겠어요.','다음 날 새벽 기차를 예약할 때 오늘인지 내일인지 날짜를 두 번씩 확인하게 돼요.'],
    ['매진된 열차의 잔여석을 매번 직접 조회해야 함','원하는 시간대에 빈자리가 생기면 알림을 받고 싶음','딱 한 시간대만 탈 수 있는데 자리가 났는지 매번 다시 검색하고 있어요.','관심 있는 열차만 골라 빈자리 소식을 받을 수 있으면 편할 것 같아요.']
  ],
  zigzag: [
    ['쿠폰 적용 조건이 결제 단계에 가서야 드러남','상품을 담기 전에 최소 금액과 제외 조건을 확인하고 싶음','금액은 채웠는데 할인 상품은 제외된다는 걸 결제할 때 알았어요.','쿠폰을 쓸 수 없는 이유랑 얼마를 더 담아야 하는지 같이 보여 주세요.'],
    ['상품 상세를 오가며 가격과 배송일을 따로 비교해야 함','찜 목록에서 최종 가격과 도착 예정일을 나란히 보고 싶음','비슷한 재킷 두 개 중에 고르려고 상세 페이지를 계속 왔다 갔다 했어요.','주말에 입을 옷이라 도착일이 중요한데 찜 목록에서는 비교하기 힘들어요.'],
    ['색상 변경 시 기존 사이즈가 바뀌어도 알아차리기 어려움','변경된 옵션을 주문 전에 다시 확인하고 싶음','검정으로 색상만 바꿨는데 사이즈가 처음 값으로 돌아갔어요.','제 사이즈가 품절이면 다른 사이즈로 넘어가기 전에 알려 줬으면 해요.'],
    ['구매했거나 관심이 없는 상품이 계속 추천됨','원하지 않는 추천을 숨기고 취향을 조정하고 싶음','선물하려고 한 번 검색했는데 제 취향이 아닌 옷으로 홈이 가득 찼어요.','이미 산 바지 대신 같이 입을 만한 상의도 추천받고 싶어요.']
  ],
  howmuch: [
    ['예상 급여에 수당이 반영된 계산 과정을 알기 어려움','수당에 반영된 근무 시간과 계산 내역을 확인하고 싶음','이번 주에만 수당이 다르게 표시됐는데 어느 날짜 때문인지 모르겠어요.','월급 합계에서 기본급과 수당을 따로 볼 수 있으면 좋겠어요.'],
    ['동일한 근무 일정을 날짜마다 반복해서 입력해야 함','요일별 근무 시간을 지정해 여러 주에 한 번에 적용하고 싶음','매주 토요일과 일요일에 같은 시간에 일하는데 입력할 게 너무 많아요.','지난주 일정을 복사하고 바뀐 날만 고치고 싶어요.'],
    ['같은 시간대의 근무 기록이 중복으로 합산됨','저장하기 전에 겹치는 일정을 확인하고 수정하고 싶음','저장이 안 된 줄 알고 다시 눌렀더니 하루 급여가 두 배가 됐어요.','반복 일정이 있는 날에 따로 근무를 입력하면 겹친다고 알려 주세요.'],
    ['월별 급여를 비교하려면 달력을 앞뒤로 이동해야 함','지난달과 이번 달의 근무 시간과 급여 차이를 함께 보고 싶음','이번 달 급여가 줄어서 지난달에 몇 시간 일했는지 달력을 넘겨 가며 확인했어요.','급여가 가장 많았던 달을 찾으려면 매달 금액을 따로 메모해야 해요.']
  ]
};
if (resumedApp) {
  mapSeason.tasks.forEach((task, i) => {
    const [problem, need, second, third] = resumeBriefs[resumedApp.id][i];
    reviewExamples[task.id] = {
      problems:[problem], needs:[need],
      reviews:[[i + 1, task.issue], [2, second], [3, third]]
    };
  });
}

const evidence = document.querySelector('#evidence');
const reviewList = evidence.querySelector('.evidence-list');
const proceed = evidence.querySelector('.proceed');

function fillBrief(card, task) {
  const example = reviewExamples[task.id];
  card.querySelector('.classification').textContent = '#' + task.kind;
  card.querySelector('h2').textContent = task.title.replace('\n', ' ');
  card.querySelectorAll('ul').forEach((list, i) => {
    const points = i ? example.needs : example.problems;
    list.replaceChildren(...points.map(text => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }));
  });
}

function openEvidence(task, submitted, slot) {
  const example = reviewExamples[task.id];
  evidence.dataset.kind = task.kind;
  fillBrief(evidence.querySelector('.brief'), task);
  reviewList.replaceChildren(...example.reviews.map(([rating, copy]) => {
    const review = document.querySelector('#example').content.firstElementChild.cloneNode(true);
    review.querySelector('.review-meta span span').textContent = rating;
    review.querySelector('.review-copy').textContent = copy;
    return review;
  }));
  const action = submitted ? '제출과제 확인하기' : '과제 도전하기';
  proceed.querySelector('span').textContent = action;
  const enterGuide = () => { location.hash = 'guide/' + task.id + '/2'; };
  proceed.onclick = async () => {
    await workReady;
    const saved = getSubmission(task.id);
    if (saved) {
      location.hash = 'result/' + task.id + '/' + (saved.index + 1);
    } else if (resumedApp || submitted) {
      showComingSoon();
    } else {
      enterGuide();
    }
  };
  const rect = slot.getBoundingClientRect();
  evidence.style.setProperty('--from-x', (rect.left + rect.width / 2 - innerWidth / 2) + 'px');
  evidence.showModal();
  reviewList.scrollLeft = 0;
}

evidence.addEventListener('click', event => {
  if (event.target === evidence || event.target.closest('.dismiss')) evidence.close();
});

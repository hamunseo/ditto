// 07 시연용 목록. 배열은 최신 등록 순이며 업데이트 날짜와 별개다.
const appCatalog = [
  {id:'kakao', name:'카카오톡', category:'커뮤니티', hot:true, people:123, date:'2026-04-12'},
  {id:'music', name:'유튜브 뮤직', category:'엔터', people:24, date:'2026-04-23'},
  {id:'webtoon', name:'네이버 웹툰', category:'엔터', people:50, date:'2026-04-16'},
  {id:'carrot', name:'당근', category:'커뮤니티', people:123, date:'2026-03-15'},
  {id:'naver', name:'네이버지도', category:'지도/교통', hot:true, people:123, date:'2026-04-12'},
  {id:'korail', completed:4, name:'코레일톡', category:'지도/교통', hot:true, people:24, date:'2026-04-23'},
  {id:'zigzag', completed:2, name:'지그재그', category:'쇼핑', group:'생활/소비', people:50, date:'2026-04-16'},
  {id:'howmuch', completed:4, name:'하우머치', category:'라이프스타일', group:'생활/소비', people:123, date:'2026-03-15'}
];
const catalogParams = new URLSearchParams(location.search);
const resumedApp = appCatalog.find(app => app.completed != null && app.id === catalogParams.get('resume'));
const demoApp = resumedApp || appCatalog.find(app => app.id === catalogParams.get('demo'));

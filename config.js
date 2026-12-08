/*
 * ──────────────────────────────────────────────
 *  Nara's Table 초대장 설정 파일
 *  이 파일만 고치면 프로그램과 링크가 바뀝니다.
 * ──────────────────────────────────────────────
 */
window.INVITE = {
  // 프로그램: 화면에는 시작 시각만 표시됩니다.
  programStart: "오후 8시 시작",

  // 순서를 바꾸려면 줄을 위아래로 옮기세요.
  // time 에 "오후 9시"처럼 적으면 그 항목 옆에 시간이 함께 보입니다. 비워두면 숨겨집니다.
  program: [
    { time: "", text: "따뜻한 뱅쇼 한 잔으로 시작해요" },
    { time: "", text: "크리스마스 쿠키는 각자의 취향대로 꾸며요" },
    { time: "", text: "오늘의 레드 포인트를 사진으로 남겨요" },
    { time: "", text: "작은 크리스마스 선물을 나눠요" },
  ],

  // 사진 동의 응답 폼 링크. 비어 있으면 버튼이 보이지 않습니다.
  // 예: photoConsentFormUrl: "https://forms.gle/xxxxxxxx",
  photoConsentFormUrl: "",

  // 지도 링크
  venueMapUrl:
    "https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EC%9A%A9%EC%82%B0%EA%B5%AC%20%EC%84%9C%EB%B9%99%EA%B3%A0%EB%A1%9C73%EA%B8%B8%207",
  parkingMapUrl:
    "https://map.naver.com/p/search/%EB%8F%88%EA%B9%8C%EC%8A%A4%EC%9E%94%EC%B9%98%20%EB%8F%99%EB%B9%99%EA%B3%A0%EC%A0%90",

  // 참가비 계좌 (복사 버튼은 accountNumber 만 복사합니다)
  bankName: "신한은행",
  accountNumber: "110-482590644",
  accountHolder: "최윤정",

  // 로고 이미지 경로. 로고 파일을 assets 폴더에 올리고 경로를 적어주세요.
  // 예: logo: "assets/logo.png"
  // 비워두면 'Nara's Home' 글자 서명이 대신 보입니다.
  logo: "assets/logo.png",
};

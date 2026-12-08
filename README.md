# Nara’s Table · 크리스마스 모바일 초대장

카카오톡으로 보내는 세로 스크롤 초대장 한 페이지입니다.

## 고치는 곳

내용 대부분은 **`config.js`** 한 파일에서 바꿉니다.

| 바꾸고 싶은 것 | config.js 항목 |
| --- | --- |
| 프로그램 순서·문구 | `program` (줄 순서 = 화면 순서) |
| 프로그램 항목별 시간 | 각 항목의 `time` (비워두면 숨김) |
| 시작 시각 문구 | `programStart` |
| 사진 동의 폼 링크 | `photoConsentFormUrl` (비어 있으면 버튼 숨김) |
| 지도 링크 | `venueMapUrl`, `parkingMapUrl` |
| 계좌 | `bankName`, `accountNumber`, `accountHolder` |
| 하단 로고 | `logo` (예: `"assets/logo.png"`, 비우면 글자 서명) |

표지 문구, 오시는 길, 드레스 코드, 사진 안내 문장은 `index.html`에 그대로 적혀 있습니다.

## 공개하기 (GitHub Pages)

1. 저장소 **Settings → Pages**
2. Source: *Deploy from a branch*, Branch: `main` / `(root)` 저장
3. 몇 분 뒤 `https://narashomeandtable-beep.github.io/Nara-s-Home/` 에서 열립니다.

카카오톡 미리보기 이미지는 `assets/og-image.jpg`이고, `index.html`의 `og:` 태그가 위 주소를 가리킵니다.
주소가 달라지면 `og:url`, `og:image` 두 줄을 함께 바꿔주세요.
카카오톡이 예전 미리보기를 보여주면 [카카오 공유 디버거](https://developers.kakao.com/tool/debugger/sharing)에서 캐시를 초기화하세요.

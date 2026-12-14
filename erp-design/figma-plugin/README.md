# ONE ERP Design Builder (Figma 플러그인)

실행하면 새 Figma 파일 안에 정리된 디자인 파일(데스크톱 + 모바일)이 자동으로 만들어집니다.

## 만들어지는 것

| 페이지 | 내용 |
|---|---|
| 01 Design System | 색상 변수(ONE ERP / Color), 간격·모서리 변수, 글자 스타일 12종, 견본 |
| 02 Components | Button, Badge, Input Field, Nav Item, Tab (variants), KPI Card |
| 03 Screens | PC 화면 3종 — 대시보드 / 구매요청 조회 / 구매요청 등록 (오토 레이아웃, 컴포넌트 인스턴스) |
| 04 Mobile | 모바일 화면 4종(390×844) — 홈 / 결재함 / 구매요청 조회 / 구매요청 등록 |

## 실행 방법 (Figma **데스크톱 앱** 필요)

1. Figma 데스크톱 앱에서 **새 디자인 파일**을 엽니다. (빈 파일에서 실행하세요. 첫 페이지 이름이 바뀝니다.)
2. 상단 메뉴 `Plugins ▸ Development ▸ Import plugin from manifest...`
3. 이 폴더의 `manifest.json`을 선택합니다.
4. `Plugins ▸ Development ▸ ONE ERP Design Builder`를 실행합니다.
5. 수 초 뒤 "ONE ERP 시안 생성 완료" 메시지가 뜹니다.

## 폰트

- 한글: **Noto Sans KR**, 숫자: **Inter** 를 사용합니다.
- Noto Sans KR을 불러올 수 없으면 자동으로 Inter로 대체합니다. (한글이 깨지면 폰트를 설치한 뒤 다시 실행하세요.)

## 문제가 생기면

- `Plugins ▸ Development ▸ Open console`(Ctrl+Alt+I)에서 빨간 오류 문구를 확인해 알려 주세요.
- 다시 실행하려면 **새 빈 파일**에서 실행하세요. (같은 파일에서 여러 번 실행하면 변수와 스타일이 중복됩니다.)

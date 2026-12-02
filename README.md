# SONG CHAERIN — 2026 DIGITAL ARTBOOK & CURATED LOOKBOOK

정화예술대학교 웹툰애니메이션과 **송채린(SONG CHAERIN)** 학생의 2026 일러스트레이션 디지털 아트북 & 매거진 포트폴리오 웹사이트입니다.

## 주요 구성

- **00 INTRO**: 45초 3D 에디토리얼 아트북 시네마틱 인트로 및 8개 챕터 점프 바
- **01 INDEX**: 인터랙티브 하드커버 북 스프레드 목차
- **02 LOOKBOOK (Chapter 1)**: 4개 독립 전시 룸 구성 (하이패션 룩북 · 시네마 액션 · 동양 기담 · 시네마스코프 파노라마) 및 정밀 감상 라이트박스(3D 조명 / 2.5× 루페 / 매거진 프레임 / 색채 대비)
- **03 ATELIER WIP (Chapter 2)**: 화이트 아틀리에 핀보드 진행작 4점
- **04 ARTIST**: 작가 소개 및 아카이브 정보

## GitHub Pages 배포 방법

1. GitHub에서 새 저장소(Repository)를 생성합니다.
2. 이 폴더에서 원격 저장소를 연결하고 `main` 브랜치를 푸시합니다.
3. GitHub 저장소의 **Settings → Pages** 메뉴로 이동합니다.
4. **Build and deployment → Source**에서 `Deploy from a branch`를 선택하고, 브랜치를 `main` / 폴더를 `/ (root)`로 지정한 뒤 **Save**를 클릭합니다.
5. 잠시 후 상단에 표시되는 `https://<사용자아이디>.github.io/<저장소이름>/` 주소에서 웹사이트를 확인할 수 있습니다.

## 파일 구조

```text
.
├── index.html          # 메인 포트폴리오 페이지
├── styles.css          # 에디토리얼 레이아웃 및 테마 스타일
├── app.js              # 챕터 룸 렌더링, 라이트박스, 인터랙션 스크립트
├── assets/
│   ├── hero-intro.mp4  # 웹용 인트로 영상
│   ├── hero-poster.jpg # 대표 포스터 이미지
│   ├── artworks/       # 완성작 및 WIP 일러스트 원화
│   ├── cutouts/        # 2.5D 패럴랙스 전경/배경 레이어
│   ├── eyes/           # Live Eyes 인터랙션 레이어
│   ├── fonts/          # 오프라인/웹 겸용 내장 서체
│   └── sfx/            # 인터랙션 사운드 효과
├── .nojekyll           # GitHub Pages Jekyll 처리 비활성화
├── .gitignore          # 미사용 대용량 마스터 영상(intro-film/) 등 제외
└── CREDITS.txt         # 서체·음원·기술 라이선스 표기
```

## 라이선스 및 크레딧

자세한 서체·음원·오픈소스 크레딧은 [CREDITS.txt](./CREDITS.txt)를 참고하세요.
모든 원화 일러스트의 저작권은 송채린(정화예술대학교 웹툰애니메이션과)에게 있습니다.

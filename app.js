/* ============================================================================
   SONG CHAERIN — 2026 CURATED LOOKBOOK & DIGITAL ARTBOOK ENGINE
   - 4 Bespoke Exhibition Rooms (Lookbook Diptych / Cinema Stage / Oriental Screen
     + Symmetrical Museum Wall / Cinemascope Panorama) + Architect's WIP Pinboard
   - Wide-Expanding Multi-Ring Click Water Ripples + Continuous Mouse Wake Ripples
   - Smooth Multi-Layer Overlap Crossfade Ambient Stage (7 artwork moods)
   - Hero Scroll Audio Smooth Fade-Out & 8-Act Chapter Scrubber
   - Silent Artwork Lightbox Open + Click-Anywhere-Outside-Artwork to Close
   ============================================================================ */

const WORKS = [
  {
    id: 'cover',
    chapter: 0,
    plate: 'PLATE 00',
    category: 'editorial',
    catLabel: 'COVER ART',
    stageLabel: 'PORTFOLIO COVER',
    mood: 'cobalt',
    titleKr: '코발트 수중 초상 · 2026 포트폴리오 표지',
    titleEn: 'Cobalt Immersion — 2026 Portfolio Cover',
    src: 'assets/artworks/00_cobalt_cover.jpg',
    eyeKey: '00_cobalt_cover',
    palette: ['#071147', '#1442FF', '#5496FF', '#C4D7F5'],
    concept: '포트폴리오 전체의 첫인상을 여는 시그니처 표지 원화입니다. 깊은 코발트 블루 수면 아래로 가라앉는 듯한 정적 속에서 흩어지는 검은 머리카락과 유리 같은 기포, 그리고 정면을 향한 서늘하고 투명한 시선을 통해 작가만의 감각적 정체성을 선언합니다.',
    analysis: '고채도 일렉트릭 코발트를 주조색으로 삼아 단색 계열 안에서 명도 차만으로 얼굴의 입체감과 빛의 굴절을 완벽하게 구축했습니다. 상단 대형 세리프 타이포그래피와 수중 기포 레이어를 자연스럽게 교차 배치하여, 순수 일러스트와 에디토리얼 그래픽 디자인의 경계를 유려하게 허물었습니다.',
    tags: ['2026 표지', '코발트 단색조', '수중 기포', '에디토리얼 타이포'],
  },
  {
    id: 'w01',
    chapter: 1,
    plate: 'LOOK 01',
    category: 'editorial',
    catLabel: 'LOOKBOOK',
    stageLabel: 'FINISHED',
    mood: 'editorial',
    titleKr: '은빛 정물과 코발트 시선',
    titleEn: 'Cobalt Lily — Silver Hair Editorial Study',
    src: 'assets/artworks/01_cobalt_lily.jpg',
    eyeKey: '01_cobalt_lily',
    palette: ['#1848FF', '#F2C14E', '#BFC8D8', '#151925'],
    concept: '은발의 나른한 인물 클로즈업과 화사한 황금빛 백합, 선명한 코발트 블루 네일을 대비시킨 하이패션 룩북 일러스트입니다. 우측 하단에 흰 테두리 스티커 형태의 전신 컷아웃을 배치해 화보 페이지의 그래픽적 재미를 극대화했습니다.',
    analysis: '창백한 피부 톤과 은빛 머리카락이라는 저채도 베이스 위에, 손톱의 쨍한 코발트 블루와 백합의 옐로우를 보색 포인트로 꽂아 시선을 단번에 붙잡습니다. 회화적 터치와 플랫 컷아웃의 대비가 세련된 에디토리얼 감각을 증명합니다.',
    tags: ['하이패션 룩북', '보색 포인트', '코발트 네일', '스티커 컷아웃'],
  },
  {
    id: 'w02',
    chapter: 1,
    plate: 'LOOK 02',
    category: 'editorial',
    catLabel: 'MAGAZINE COVER',
    stageLabel: 'FINISHED',
    mood: 'editorial',
    titleKr: '파라독스 · 매거진 커버 에디토리얼',
    titleEn: 'Paradoxe — Fashion Magazine Cover Homage',
    src: 'assets/artworks/02_paradoxe_editorial.jpg',
    bgSrc: 'assets/cutouts/02_paradoxe_editorial_bg.jpg',
    fgSrc: 'assets/cutouts/02_paradoxe_editorial_fg.png',
    ovSrc: 'assets/cutouts/02_paradoxe_editorial_ov.png',
    ovMode: 'cover',
    palette: ['#D92E3A', '#171922', '#F4F2EE', '#8F96A8'],
    concept: '글로벌 럭셔리 패션 매거진 커버의 조형 언어를 캐릭터 일러스트로 재해석한 에디토리얼 작품입니다. 역동적으로 몸을 젖힌 레드 헤어 모델의 과감한 포즈와 대형 세리프 타이틀을 겹쳐 실제 화보집 같은 완성도를 구현했습니다.',
    analysis: '인물의 시선과 손끝이 만들어내는 대각선 리듬이 정적인 타이포그래피와 긴장감 있게 맞물립니다. 선명한 붉은 머리카락의 결 표현과 매트한 블랙 의상의 명암 절제가 프로페셔널한 화보 톤앤매너를 단단히 받쳐줍니다.',
    tags: ['매거진 커버', '에디토리얼 레이아웃', '레드 헤어', '사선 포즈'],
  },
  {
    id: 'w03',
    chapter: 1,
    plate: 'SCENE 03',
    category: 'action',
    catLabel: 'CINEMA ACTION',
    stageLabel: 'FINISHED',
    mood: 'action',
    titleKr: '서치라이트 추격 · 로우 앵글 어반 액션',
    titleEn: 'Searchlight Pursuit — Low-Angle Urban Action',
    src: 'assets/artworks/03_spotlight_action.jpg',
    bgSrc: 'assets/cutouts/03_spotlight_action_bg.jpg',
    fgSrc: 'assets/cutouts/03_spotlight_action_fg.png',
    palette: ['#1D2247', '#4B78FF', '#F2C088', '#D93B54'],
    concept: '도심 야경 속 경찰차 사이렌과 하늘에서 쏟아지는 거대한 서치라이트를 등지고 선 인물을 극단적인 로우 앵글로 포착한 액션 일러스트입니다. 스파이크 장식 부츠와 총기를 거머쥔 손, 도발적인 미소가 영화의 결정적 스틸컷 같은 에너지를 폭발시킵니다.',
    analysis: '지면 가까이에서 올려다보는 광각 원근법으로 전경의 부츠·총기에서 원경의 얼굴까지 압도적인 깊이감을 연출했습니다. 80년대 셀 애니메이션을 연상시키는 선명한 외곽선, 역광 림라이트, 블루·레드 경광등의 색 온도 대비가 탁월합니다.',
    tags: ['로우 앵글 투시', '역광 서치라이트', '어반 액션', '셀 애니메이션 무드'],
  },
  {
    id: 'w04',
    chapter: 1,
    plate: 'SCROLL 04',
    seal: '肆',
    category: 'oriental',
    catLabel: 'ORIENTAL',
    stageLabel: 'FINISHED',
    mood: 'smoke',
    titleKr: '비취빛 연기와 곰방대',
    titleEn: 'Jade Pipe — Crimson Ground & White Smoke',
    src: 'assets/artworks/04_smoke_jade.jpg',
    bgSrc: 'assets/cutouts/04_smoke_jade_bg.jpg',
    fgSrc: 'assets/cutouts/04_smoke_jade_fg.png',
    ovSrc: 'assets/cutouts/04_smoke_jade_ov.png',
    ovMode: 'smoke',
    palette: ['#8C1822', '#7BC4A8', '#F2F0EA', '#1C1418'],
    concept: '깊은 주홍빛 배경 앞에 서 있는 비취색 피부와 뾰족한 귀를 지닌 인외 캐릭터의 몽환적 초상입니다. 길게 뻗은 곰방대 끝에서 피어올라 화면 전체를 휘감는 백색 연기가 신비롭고 퇴폐적인 동양 판타지 정서를 자아냅니다.',
    analysis: '배경의 적색과 피부의 비취색이라는 대담한 보색 대비를 고급스럽게 조율했습니다. 단단하게 잡힌 얼굴 이목구비의 음영과 공기 중에 흐트러지며 사라지는 연기 브러시의 대비가 화면에 유려한 호흡을 불어넣습니다.',
    tags: ['동양 판타지', '비취·주홍 보색', '연기 연출', '인외 캐릭터'],
  },
  {
    id: 'w05',
    chapter: 1,
    plate: 'SCROLL 05',
    seal: '伍',
    category: 'oriental',
    catLabel: 'ORIENTAL · INTERACTIVE',
    stageLabel: 'ILLUST + SHEET',
    mood: 'smoke',
    titleKr: '붉은 양산과 뱀의 여인',
    titleEn: 'Scarlet Serpent — Parasol & Drifting Smoke',
    src: 'assets/artworks/05_smoke_crimson.jpg',
    bgSrc: 'assets/cutouts/05_smoke_crimson_bg.jpg',
    fgSrc: 'assets/cutouts/05_smoke_crimson_fg.png',
    ovSrc: 'assets/cutouts/05_smoke_crimson_ov.png',
    ovMode: 'smoke',
    altSrc: 'assets/artworks/06_serpent_sheet.jpg',
    altLabel: '캐릭터 디자인 시트',
    palette: ['#B31B2C', '#40B889', '#F0D58C', '#18141E'],
    concept: '화려한 붉은 드레스와 전통 양산, 긴 담뱃대를 든 금발의 뱀 요괴 여인을 그린 대표 동양 판타지 일러스트입니다. 아래 전환 버튼으로 완성 일러스트와 실제 캐릭터 디자인 시트를 즉시 비교할 수 있습니다.',
    analysis: '붉은 천의 주름과 반투명하게 감겨 올라가는 청백색 연기가 원형 구도를 이루며 인물의 매혹적인 표정으로 시선을 모읍니다. 금발의 따뜻한 하이라이트와 어두운 배경 속 비취빛 기류가 겹쳐 강렬한 캐릭터 아우라를 완성했습니다.',
    tags: ['붉은 양산', '뱀 요괴', '연기 구도', '시트 비교 지원'],
  },
  {
    id: 'w06',
    chapter: 1,
    plate: 'SPEC 06',
    category: 'oriental',
    catLabel: 'CHARACTER SHEET',
    stageLabel: 'DESIGN SHEET',
    mood: 'smoke',
    titleKr: '뱀의 여인 · 캐릭터 컨셉 디자인 시트',
    titleEn: 'Serpent Lady — Full-Body Character Concept Sheet',
    src: 'assets/artworks/06_serpent_sheet.jpg',
    palette: ['#C42536', '#2B3A35', '#E8CF8E', '#F4F4F6'],
    concept: 'SCROLL 05 ‘붉은 양산과 뱀의 여인’의 세계관을 실무 프로덕션 기준에 맞춰 정리한 캐릭터 디자인 시트입니다. 얼굴 클로즈업 흉상과 함께 인체 상반신에서 거대한 뱀 꼬리로 매끄럽게 이어지는 전신 실루엣을 명쾌하게 제시했습니다.',
    analysis: '인간의 허리선에서 파충류의 비늘 패턴으로 전환되는 경계 부위의 해부학적 자연스러움과 장신구 디테일이 매우 치밀합니다. 완성 일러스트의 감성을 유지하면서도 웹툰·게임 원화 제작에 즉시 투입 가능한 명확한 선화와 컬러 지정 능력을 증명합니다.',
    tags: ['캐릭터 시트', '전신 컨셉아트', '인외 해부학', '프로덕션 설계'],
  },
  {
    id: 'w07',
    chapter: 1,
    plate: 'STAGE 07',
    category: 'oriental',
    catLabel: 'CENTERPIECE · DARK',
    stageLabel: 'FINISHED',
    mood: 'marionette',
    titleKr: '붉은 실과 부적의 인형극',
    titleEn: 'Crimson Marionette — Fox Mask & Talismans',
    src: 'assets/artworks/07_crimson_marionette.jpg',
    bgSrc: 'assets/cutouts/07_crimson_marionette_bg.jpg',
    fgSrc: 'assets/cutouts/07_crimson_marionette_fg.png',
    palette: ['#C81E32', '#E8BA3C', '#241822', '#E5DCE0'],
    concept: '여우 가면과 주술적 문양이 새겨진 황색 부적들, 그리고 화면을 날카롭게 가로지르는 붉은 실에 얽힌 구체관절 인형 소녀의 동양 기담 일러스트입니다. 표정 없이 어딘가를 응시하는 인형의 눈동자가 팽팽한 긴장감과 서늘한 미학을 만들어냅니다.',
    analysis: '사방에서 교차하는 붉은 실이 자연스러운 시선 유도선 역할을 하며 중앙의 인형 얼굴을 강력하게 고정합니다. 도자기처럼 매끈한 관절 피부 질감, 흩날리는 부적의 종이 질감, 어둠 속에 잠긴 가면들의 배치로 한 편의 오컬트 무대극을 완성했습니다.',
    tags: ['동양 기담', '구체관절 인형', '여우 가면', '붉은 실·부적'],
  },
  {
    id: 'w08',
    chapter: 1,
    plate: 'PANORAMA 08',
    category: 'cinematic',
    catLabel: 'CINEMASCOPE FINALE',
    stageLabel: 'FINISHED',
    mood: 'sunset',
    titleKr: '노을빛 초원의 포옹',
    titleEn: 'Golden Embrace — Backlit Meadow Panorama',
    src: 'assets/artworks/08_golden_embrace.jpg',
    bgSrc: 'assets/cutouts/08_golden_embrace_bg.jpg',
    fgSrc: 'assets/cutouts/08_golden_embrace_fg.png',
    palette: ['#F2A438', '#C94238', '#4F6E42', '#FFF1C8'],
    concept: '챕터 1의 대미를 장식하는 16:10 와이드 시네마스코프 서정 일러스트입니다. 해 질 녘 황금빛 역광이 쏟아지는 드넓은 초원 위, 바람에 길게 흩날리는 붉은 머리카락 사이로 서로를 끌어안은 두 인물의 애틋한 순간을 담아냈습니다.',
    analysis: '앞선 작품들의 차갑고 날카로운 긴장감을 단숨에 녹여내는 압도적인 빛의 온도 변화가 백미입니다. 강한 역광으로 인물 윤곽에 눈부신 골든 림라이트를 얹고, 풀잎과 머리카락이 같은 방향의 유체 흐름을 타도록 연출해 극장판 애니메이션 엔딩 장면을 방불케 합니다.',
    tags: ['골든아워 역광', '시네마스코프 구도', '바람·머리카락 연출', '서정적 클라이맥스'],
  },
  // ==================== CHAPTER 2 · WORK IN PROGRESS ====================
  {
    id: 'w09',
    chapter: 2,
    plate: 'WIP 01',
    category: 'wip',
    catLabel: 'ATELIER WIP',
    stageLabel: 'FLAT COLOR · 65%',
    progress: 65,
    tilt: '-0.8deg',
    mood: 'wip',
    titleKr: '숲속의 두 호랑이와 여인',
    titleEn: 'Forest Tigers — Hanbok-Inspired Composition',
    src: 'assets/artworks/09_wip_tigers.jpg',
    palette: ['#4E7A4A', '#D97B2B', '#1C2228', '#D7E5C8'],
    concept: '햇살이 스며드는 울창한 숲속, 한복에서 영감을 얻은 단아한 의상을 입은 여인이 두 마리의 호랑이 사이에 여유롭게 걸터앉아 있는 민화적 판타지 일러스트의 진행작입니다.',
    analysis: '호랑이 두 마리의 육중한 해부학적 형태와 줄무늬 패턴, 수직으로 뻗은 숲 배경의 공간 밀도를 탄탄하게 구축한 배색 단계입니다. 향후 햇빛 투과광과 털 질감 묘사가 더해질 때의 완성도가 기대됩니다.',
    tags: ['한국적 판타지', '호랑이 해부학', '배색 단계', '구도 완성'],
  },
  {
    id: 'w10',
    chapter: 2,
    plate: 'WIP 02',
    category: 'wip',
    catLabel: 'ATELIER WIP',
    stageLabel: 'BASE COLOR · 55%',
    progress: 55,
    tilt: '0.7deg',
    mood: 'wip',
    titleKr: '옥 귀걸이와 진주 장식의 초상',
    titleEn: 'Jade Earring — Ornamental Portrait Study',
    src: 'assets/artworks/10_wip_jade_earring.jpg',
    palette: ['#181B22', '#6FB8A6', '#D95050', '#E8E3DE'],
    concept: '흑발과 입술 피어싱, 섬세한 손동작, 그리고 동양적 비취 옥 귀걸이와 진주 목걸이가 어우러진 모던 오리엔탈 초상 일러스트의 채색 초기 단계입니다.',
    analysis: '자신감 있는 펜 선화 위에 얼굴의 섬세한 표정과 손가락 제스처, 장신구 레이어링을 명쾌하게 설계했습니다. 흑색 의상과 비취·진주·붉은 태슬의 절제된 컬러 배치가 돋보입니다.',
    tags: ['모던 오리엔탈', '섬세한 선화', '장신구 디테일', '밑색 설계'],
  },
  {
    id: 'w11',
    chapter: 2,
    plate: 'WIP 03',
    category: 'wip',
    catLabel: 'ATELIER WIP',
    stageLabel: 'LIGHTING RENDER · 78%',
    progress: 78,
    tilt: '0.6deg',
    mood: 'wip',
    titleKr: '검은 날개 너머의 푸른 눈동자',
    titleEn: 'Black Wing — Atmospheric Lighting Study',
    src: 'assets/artworks/11_wip_black_wing.jpg',
    palette: ['#101324', '#3A4CE0', '#8EA8FF', '#DFE5F0'],
    concept: '화면 전경을 대각선으로 가로지르는 거대한 검은 까마귀 날개 뒤로, 차갑고 투명한 푸른 눈동자가 빛나는 소녀를 포착한 다크 판타지 일러스트의 조명 렌더링 단계입니다.',
    analysis: '어두운 깃털 덩어리에는 과감한 소프트 브러시로 심도(DOF)를 주고, 날개 너머 얼굴과 눈동자에만 선명한 초점과 푸른 반사광을 집중시켜 극적인 시선 몰입을 유도하는 중입니다.',
    tags: ['심도(DOF) 연출', '푸른 눈동자', '조명 렌더링', '다크 판타지'],
  },
  {
    id: 'w12',
    chapter: 2,
    plate: 'WIP 04',
    category: 'wip',
    catLabel: 'ATELIER WIP',
    stageLabel: 'ROUGH SKETCH · 35%',
    progress: 35,
    tilt: '-0.7deg',
    mood: 'wip',
    titleKr: '백발 쌍둥이 기사 · 러프 컨셉 스케치',
    titleEn: 'Twin Armored Ears — Rough Character Sketch',
    src: 'assets/artworks/12_wip_twin_ears.jpg',
    palette: ['#C852A8', '#8B899C', '#E6E2EA', '#473D4C'],
    concept: '백발의 수인 귀를 지닌 두 쌍둥이 캐릭터가 판금 갑옷과 화사한 핑크 리본, 드레스를 조합해 입은 콘트라스트 콘셉트 일러스트의 초기 러프 스케치입니다.',
    analysis: '강인한 금속 갑옷과 사랑스러운 리본·프릴 드레스라는 상반된 모티프를 두 인물의 서로 다른 시선 방향과 포즈로 조화롭게 엮어가는 형태 탐색 과정을 투명하게 보여줍니다.',
    tags: ['러프 스케치', '쌍둥이 컨셉', '갑옷×리본 대비', '캐릭터 구상'],
  },
];

const byId = (id) => WORKS.find(w => w.id === id);
const swatchesHtml = (w) => w.palette.map(hex => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`).join('');
const tagsHtml = (w) => w.tags.map(t => `<span class="tag-pill"># ${t}</span>`).join('');

function artworkMediaHtml(w) {
  if (w.bgSrc && w.fgSrc) {
    const ovHtml = w.ovSrc
      ? `<img class="depth-ov is-${w.ovMode || 'smoke'}" src="${w.ovSrc}" alt="" aria-hidden="true" />`
      : '';
    return `
      <span class="depth-25d" data-depth-id="${w.id}">
        <img class="depth-spacer" src="${w.src}" alt="${w.titleKr}" />
        <img class="depth-bg" src="${w.bgSrc}" alt="" aria-hidden="true" />
        <span class="depth-sheen" aria-hidden="true"></span>
        <img class="depth-fg" src="${w.fgSrc}" alt="" aria-hidden="true" />
        ${ovHtml}
        <span class="fx-tech-badge" aria-hidden="true">2.5D DEPTH</span>
      </span>
    `;
  }
  if (w.eyeKey) {
    return `
      <span class="live-eye-wrap" data-eye-key="${w.eyeKey}">
        <img src="${w.src}" alt="${w.titleKr}" />
        <canvas class="live-eye-canvas" aria-hidden="true"></canvas>
        <span class="fx-tech-badge" aria-hidden="true">LIVE EYES · GAZE</span>
      </span>
    `;
  }
  return `<img src="${w.src}" alt="${w.titleKr}" />`;
}

// ============================================================================
// REFINED SOUND ENGINE
// - Crisp Minnaert Water-Drop '똑' ONLY on general page clicks
// - ZERO sound when opening/viewing/navigating artworks in Lightbox!
// ============================================================================
let soundEnabled = false;
let audioCtx = null;

function ensureAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}

function synthFallbackDrop() {
  ensureAudioCtx();
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(690, now);
  osc.frequency.exponentialRampToValueAtTime(1260, now + 0.036);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(now); osc.stop(now + 0.11);
}

function playDropSfx() {
  try {
    const a = new Audio('assets/sfx/drop.wav');
    a.volume = 0.52;
    const p = a.play();
    if (p && typeof p.catch === 'function') p.catch(() => synthFallbackDrop());
  } catch (_) {
    synthFallbackDrop();
  }
}

// ============================================================================
// RENDER BESPOKE 4-ROOM EXHIBITION (CHAPTER 1) + ARCHITECT'S PINBOARD (CHAPTER 2)
// ============================================================================
function renderGallery() {
  const roomsEl = document.getElementById('chapter1Rooms');
  const pinEl = document.getElementById('chapter2Pinboard');
  if (!roomsEl || !pinEl) return;

  const w1 = byId('w01'), w2 = byId('w02'), w3 = byId('w03'),
        w4 = byId('w04'), w5 = byId('w05'), w6 = byId('w06'),
        w7 = byId('w07'), w8 = byId('w08');

  roomsEl.innerHTML = `
    <!-- ROOM I: HIGH-FASHION LOOKBOOK ASYMMETRIC DIPTYCH -->
    <section class="room-block" data-room-cat="editorial" data-mood="editorial">
      <div class="room-banner">
        <div class="room-banner-left">
          <span class="room-kicker">ROOM I · EDITORIAL</span>
          <h3 class="room-heading">High-Fashion Lookbook Spread</h3>
        </div>
        <span class="room-note">매거진 더블 스프레드 구성 · 01 — 02</span>
      </div>

      <div class="lookbook-diptych">
        ${[w1, w2].map((w, idx) => `
          <article class="lookbook-col ${idx === 1 ? 'is-staggered' : ''}" data-work-id="${w.id}" data-mood="editorial">
            <div class="mag-plate-shell">
              <span class="mag-spine-label">SONG CHAERIN · ${w.plate} · 2026 EDITION</span>
              <span class="mag-giant-num">0${idx + 1}</span>
              <button type="button" class="artwork-trigger" data-open-id="${w.id}" aria-label="${w.titleKr} 크게 보기">
                ${artworkMediaHtml(w)}
              </button>
              <div class="mag-caption-box">
                <div class="mag-caption-head">
                  <div>
                    <h4 class="mag-title-kr">${w.titleKr}</h4>
                    <p class="mag-title-en">${w.titleEn}</p>
                  </div>
                  <div class="mag-swatches">${swatchesHtml(w)}</div>
                </div>
                <div class="mag-two-col">
                  <div><h4>CONCEPT</h4><p>${w.concept}</p></div>
                  <div><h4>ANALYSIS</h4><p>${w.analysis}</p></div>
                </div>
                <div class="mag-foot-tags">${tagsHtml(w)}</div>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <!-- ROOM II: FULL-WIDTH CINEMA ACTION FEATURE STAGE -->
    <section class="room-block" data-room-cat="action" data-mood="action" data-work-id="${w3.id}">
      <div class="room-banner">
        <div class="room-banner-left">
          <span class="room-kicker">ROOM II · CINEMA FEATURE</span>
          <h3 class="room-heading">Urban Searchlight Perspective</h3>
        </div>
        <span class="room-note">와이드 시네마 포스터 스테이지 · 03</span>
      </div>

      <div class="cinema-stage">
        <div class="cinema-top-grid">
          <div class="cinema-headline-stack">
            <span class="cinema-badge">${w3.plate} · 80s CEL BACKLIT MOOD</span>
            <h3 class="cinema-display">Searchlight<br />Pursuit</h3>
            <p class="cinema-kr">${w3.titleKr}</p>
            <p class="cinema-pullquote">${w3.concept}</p>
          </div>
          <div class="cinema-poster-frame">
            <button type="button" class="artwork-trigger" data-open-id="${w3.id}" aria-label="${w3.titleKr} 크게 보기">
              ${artworkMediaHtml(w3)}
            </button>
          </div>
        </div>

        <div class="cinema-spec-strip">
          <div class="cinema-spec-col">
            <h4>CAMERA &amp; PERSPECTIVE</h4>
            <p>${w3.analysis}</p>
          </div>
          <div class="cinema-spec-col">
            <h4>KEY MOTIFS</h4>
            <div class="mag-foot-tags" style="margin-top:4px">${tagsHtml(w3)}</div>
          </div>
          <div class="cinema-spec-col">
            <h4>CHROMATIC KEY</h4>
            <div class="mag-swatches" style="margin-top:6px">${swatchesHtml(w3)}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ROOM III: ORIENTAL FOLDING SCREEN + PRODUCTION SPEC + SYMMETRICAL MUSEUM WALL -->
    <section class="room-block" data-room-cat="oriental" data-mood="smoke">
      <div class="room-banner">
        <div class="room-banner-left">
          <span class="room-kicker">ROOM III · ORIENTAL MYTHOLOGY</span>
          <h3 class="room-heading">Folding Screen &amp; Theatrical Niche</h3>
        </div>
        <span class="room-note">동양 병풍 2폭 + 캐릭터 시트 + 대칭 전시 벽면 · 04 — 07</span>
      </div>

      <!-- 3A. Paired Oriental Scroll Panels (Plate 04 & Plate 05 with Interactive Sheet Toggle) -->
      <div class="oriental-screen-wrap">
        ${[w4, w5].map((w) => `
          <article class="scroll-panel" data-work-id="${w.id}" data-mood="smoke">
            <div class="scroll-top-bar">
              <span>${w.plate} · ${w.catLabel}</span>
              <span class="seal-stamp">${w.seal}</span>
            </div>
            <div class="scroll-art-box">
              <button type="button" class="artwork-trigger" data-open-id="${w.id}" aria-label="${w.titleKr} 크게 보기">
                ${artworkMediaHtml(w)}
              </button>
            </div>
            ${w.altSrc ? `
              <div class="sheet-toggle-bar" data-toggle-id="${w.id}">
                <button type="button" class="sheet-toggle-btn active" data-which="main">완성 일러스트</button>
                <button type="button" class="sheet-toggle-btn" data-which="alt">${w.altLabel} 바로 전환</button>
              </div>
            ` : ''}
            <div class="scroll-copy">
              <h3>${w.titleKr}</h3>
              <p class="en">${w.titleEn}</p>
              <p>${w.concept}</p>
              <p>${w.analysis}</p>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:14px">
                <div class="mag-swatches">${swatchesHtml(w)}</div>
                <div class="mag-foot-tags" style="margin-top:0">${tagsHtml(w)}</div>
              </div>
            </div>
          </article>
        `).join('')}
      </div>

      <!-- 3B. Architectural Character Concept Spec Strip (Plate 06) -->
      <article class="sheet-blueprint-card" data-work-id="${w6.id}" data-mood="smoke">
        <div class="sheet-blueprint-img">
          <button type="button" class="artwork-trigger" data-open-id="${w6.id}" aria-label="${w6.titleKr} 크게 보기">
            <img src="${w6.src}" alt="${w6.titleKr}" />
          </button>
        </div>
        <div>
          <span class="sheet-spec-meta">${w6.plate} · PRODUCTION CONCEPT BLUEPRINT</span>
          <h3 class="mag-title-kr" style="font-size:26px">${w6.titleKr}</h3>
          <p class="mag-title-en" style="margin-bottom:16px">${w6.titleEn}</p>
          <p style="margin:0 0 14px;font-size:14px;line-height:1.85;color:rgba(235,242,240,0.85);word-break:keep-all">${w6.concept}</p>
          <p style="margin:0 0 18px;font-size:14px;line-height:1.85;color:rgba(218,232,226,0.78);word-break:keep-all">${w6.analysis}</p>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
            <div class="mag-swatches">${swatchesHtml(w6)}</div>
            <div class="mag-foot-tags" style="margin-top:0">${tagsHtml(w6)}</div>
          </div>
        </div>
      </article>

      <!-- 3C. Symmetrical Theatrical Museum Centerpiece Wall (Plate 07: Crimson Marionette) -->
      <article class="centerpiece-wall" data-work-id="${w7.id}" data-mood="marionette">
        <div class="centerpiece-side">
          <h4>${w7.plate} · CONCEPT</h4>
          <h3>${w7.titleKr}</h3>
          <p class="en">${w7.titleEn}</p>
          <p>${w7.concept}</p>
          <div class="mag-swatches">${swatchesHtml(w7)}</div>
        </div>

        <div class="centerpiece-niche">
          <button type="button" class="artwork-trigger" data-open-id="${w7.id}" aria-label="${w7.titleKr} 크게 보기">
            ${artworkMediaHtml(w7)}
          </button>
        </div>

        <div class="centerpiece-side">
          <h4>VISUAL ANALYSIS</h4>
          <p>${w7.analysis}</p>
          <div class="mag-foot-tags">${tagsHtml(w7)}</div>
        </div>
      </article>
    </section>

    <!-- ROOM IV: FULL-BLEED CINEMASCOPE PANORAMA FINALE (Plate 08) -->
    <section class="room-block" data-room-cat="cinematic" data-mood="sunset" data-work-id="${w8.id}">
      <div class="room-banner">
        <div class="room-banner-left">
          <span class="room-kicker">ROOM IV · CINEMASCOPE FINALE</span>
          <h3 class="room-heading">Golden Hour Horizon Panorama</h3>
        </div>
        <span class="room-note">와이드 파노라마 에필로그 · 08</span>
      </div>

      <div class="panorama-stage">
        <div class="panorama-frame">
          <button type="button" class="artwork-trigger" data-open-id="${w8.id}" aria-label="${w8.titleKr} 크게 보기">
            ${artworkMediaHtml(w8)}
          </button>
        </div>
        <div class="panorama-colophon">
          <div>
            <h3>${w8.titleKr}</h3>
            <p class="en">${w8.titleEn}</p>
            <div class="mag-swatches">${swatchesHtml(w8)}</div>
          </div>
          <div>
            <h4>CONCEPT · 작품 컨셉</h4>
            <p>${w8.concept}</p>
          </div>
          <div>
            <h4>VISUAL ANALYSIS · 빛과 바람의 연출</h4>
            <p>${w8.analysis}</p>
            <div class="mag-foot-tags">${tagsHtml(w8)}</div>
          </div>
        </div>
      </div>
    </section>
  `;

  // CHAPTER 2: WHITE ATELIER ARCHITECT'S PINBOARD (4 WIP WORKS)
  const wipWorks = WORKS.filter(w => w.chapter === 2);
  pinEl.innerHTML = wipWorks.map((w, idx) => `
    <article class="pin-card ${idx % 2 === 1 ? 'is-offset' : ''}" style="--tilt:${w.tilt}" data-mood="wip" data-work-id="${w.id}">
      <div class="pin-tape" aria-hidden="true"></div>
      <button type="button" class="pin-thumb-btn" data-open-id="${w.id}" aria-label="${w.titleKr} 자세히 보기">
        <img src="${w.src}" alt="${w.titleKr}" />
        <span class="pin-stamp">${w.stageLabel}</span>
      </button>
      <div class="pin-body">
        <div class="pin-meta-row">
          <span>${w.plate} · STUDIO BOARD</span>
          <span>${w.progress}% COMPLETE</span>
        </div>
        <div class="wip-progress-track"><div class="wip-progress-bar" style="width:${w.progress}%"></div></div>
        <h3 class="pin-title-kr">${w.titleKr}</h3>
        <p class="pin-title-en">${w.titleEn}</p>
        <p class="pin-desc">${w.concept} ${w.analysis}</p>
        <div class="pin-tags">${w.tags.map(t => `<span>#${t}</span>`).join('')}</div>
      </div>
    </article>
  `).join('');

  // Bind Serpent Illustration <-> Character Sheet toggle button
  roomsEl.querySelectorAll('.sheet-toggle-bar').forEach(bar => {
    const work = byId(bar.dataset.toggleId);
    const panel = bar.closest('.scroll-panel');
    const depthWrap = panel.querySelector('.depth-25d');
    const spacerImg = panel.querySelector('.depth-spacer') || panel.querySelector('img');
    bar.querySelectorAll('.sheet-toggle-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        bar.querySelectorAll('.sheet-toggle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const isAlt = btn.dataset.which === 'alt';
        if (depthWrap) depthWrap.classList.toggle('is-flat', isAlt);
        if (spacerImg) spacerImg.src = isAlt ? work.altSrc : work.src;
      });
    });
  });

  // Bind artwork open triggers (SILENT — zero sound!)
  document.querySelectorAll('[data-open-id]').forEach(el => {
    el.addEventListener('click', () => openLightbox(el.dataset.openId));
  });
}

// ============================================================================
// SMOOTH MULTI-LAYER OVERLAP CROSSFADE AMBIENT STAGE (7 ARTWORK MOODS)
// ============================================================================
const MOODS = ['cobalt', 'editorial', 'action', 'smoke', 'marionette', 'sunset', 'wip'];
const MOOD_BG = {
  cobalt:     [6, 12, 34],
  editorial:  [10, 12, 22],
  action:     [10, 9, 24],
  smoke:      [14, 9, 14],
  marionette: [18, 7, 13],
  sunset:     [26, 16, 11],
  wip:        [244, 246, 251],
};
let activeMood = 'cobalt';
const moodWeights = { cobalt: 1, editorial: 0, action: 0, smoke: 0, marionette: 0, sunset: 0, wip: 0 };
const curBg = [...MOOD_BG.cobalt];

function setMood(m) {
  if (!MOOD_BG[m] || m === activeMood) return;
  activeMood = m;
  document.body.dataset.mood = m;
}

function initAmbientStage() {
  const canvas = document.getElementById('ambientStage');
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, dpr = 1;

  const bubbles = Array.from({ length: 42 }, (_, i) => ({
    x: (i * 97) % 100 / 100, y: Math.random(),
    r: 4 + Math.random() * 18, spd: 0.015 + Math.random() * 0.035, ph: Math.random() * 6.28
  }));
  const smokePuffs = Array.from({ length: 16 }, (_, i) => ({
    x: (i % 2 === 0 ? 0.14 : 0.86) + (Math.random() - 0.5) * 0.28,
    y: Math.random(), r: 160 + Math.random() * 200,
    spd: 0.012 + Math.random() * 0.02, jade: i % 2 === 0, ph: Math.random() * 6.28
  }));
  const talismans = Array.from({ length: 12 }, () => ({
    x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.012,
    vy: -0.016 - Math.random() * 0.018, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.6
  }));

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const t0 = performance.now();
  function tick(now) {
    const t = (now - t0) * 0.001;
    for (const k of MOODS) {
      const target = k === activeMood ? 1 : 0;
      moodWeights[k] += (target - moodWeights[k]) * 0.042;
      if (moodWeights[k] < 0.002) moodWeights[k] = 0;
    }
    const tgtBg = MOOD_BG[activeMood];
    for (let c = 0; c < 3; c++) curBg[c] += (tgtBg[c] - curBg[c]) * 0.042;
    ctx.fillStyle = `rgb(${Math.round(curBg[0])}, ${Math.round(curBg[1])}, ${Math.round(curBg[2])})`;
    ctx.fillRect(0, 0, W, H);

    if (moodWeights.cobalt > 0.005) {
      ctx.save(); ctx.globalAlpha = moodWeights.cobalt;
      const g = ctx.createRadialGradient(W * 0.25, H * 0.3, 40, W * 0.25, H * 0.3, Math.max(W, H) * 0.78);
      g.addColorStop(0, 'rgba(20, 74, 255, 0.34)');
      g.addColorStop(0.55, 'rgba(10, 34, 145, 0.14)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (const b of bubbles) {
        const y = ((b.y - t * b.spd) % 1 + 1) % 1;
        const x = b.x * W + Math.sin(t * 1.1 + b.ph) * 22;
        const yy = y * (H + 80) - 40;
        ctx.strokeStyle = 'rgba(135, 192, 255, 0.28)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(x, yy, b.r, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(220, 240, 255, 0.35)';
        ctx.beginPath(); ctx.arc(x - b.r * 0.3, yy - b.r * 0.3, b.r * 0.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    if (moodWeights.editorial > 0.005) {
      ctx.save(); ctx.globalAlpha = moodWeights.editorial;
      const g1 = ctx.createRadialGradient(W * 0.82, H * 0.22, 20, W * 0.82, H * 0.22, W * 0.55);
      g1.addColorStop(0, 'rgba(242, 184, 75, 0.18)'); g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);
      const g2 = ctx.createRadialGradient(W * 0.14, H * 0.78, 20, W * 0.14, H * 0.78, W * 0.55);
      g2.addColorStop(0, 'rgba(28, 76, 255, 0.24)'); g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)'; ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.restore();
    }

    if (moodWeights.action > 0.005) {
      ctx.save(); ctx.globalAlpha = moodWeights.action; ctx.globalCompositeOperation = 'screen';
      const ang = Math.sin(t * 0.7) * 0.28;
      ctx.save(); ctx.translate(W * 0.55, -80); ctx.rotate(ang);
      const bg = ctx.createLinearGradient(0, 0, 0, H * 1.3);
      bg.addColorStop(0, 'rgba(155, 198, 255, 0.28)'); bg.addColorStop(0.6, 'rgba(65, 110, 255, 0.08)'); bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.lineTo(420, H * 1.3); ctx.lineTo(-420, H * 1.3); ctx.closePath(); ctx.fill();
      ctx.restore();
      const s = Math.sin(t * 3.4);
      const lg = ctx.createRadialGradient(0, H * 0.65, 20, 0, H * 0.65, W * 0.52);
      lg.addColorStop(0, `rgba(45, 115, 255, ${0.14 + Math.max(0, s) * 0.16})`); lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      const rg = ctx.createRadialGradient(W, H * 0.4, 20, W, H * 0.4, W * 0.52);
      rg.addColorStop(0, `rgba(235, 45, 72, ${0.12 + Math.max(0, -s) * 0.14})`); rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    if (moodWeights.smoke > 0.005) {
      ctx.save(); ctx.globalAlpha = moodWeights.smoke; ctx.globalCompositeOperation = 'screen';
      for (const p of smokePuffs) {
        const y = ((p.y - t * p.spd) % 1 + 1) % 1;
        const px = p.x * W + Math.sin(t * 0.55 + p.ph) * 65;
        const py = y * (H + 340) - 170;
        const sg = ctx.createRadialGradient(px, py, 10, px, py, p.r);
        if (p.jade) { sg.addColorStop(0, 'rgba(78, 210, 155, 0.15)'); sg.addColorStop(0.55, 'rgba(42, 130, 96, 0.06)'); }
        else { sg.addColorStop(0, 'rgba(235, 240, 245, 0.11)'); sg.addColorStop(0.55, 'rgba(180, 40, 58, 0.05)'); }
        sg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(px, py, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    if (moodWeights.marionette > 0.005) {
      ctx.save(); ctx.globalAlpha = moodWeights.marionette;
      const cr = ctx.createRadialGradient(W * 0.5, H * 0.5, 40, W * 0.5, H * 0.5, W * 0.65);
      cr.addColorStop(0, 'rgba(195, 22, 46, 0.22)'); cr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cr; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(224, 38, 68, 0.42)'; ctx.lineWidth = 1.25;
      for (let i = 0; i < 8; i++) {
        const vib = Math.sin(t * 2.2 + i * 1.1) * 14;
        ctx.beginPath(); ctx.moveTo(0, (i / 7) * H); ctx.quadraticCurveTo(W * 0.5, H * 0.48 + vib, W, ((7 - i) / 7) * H); ctx.stroke();
      }
      for (const tl of talismans) {
        const y = ((tl.y + t * tl.vy) % 1 + 1) % 1;
        const x = ((tl.x + t * tl.vx) % 1 + 1) % 1;
        ctx.save(); ctx.translate(x * W, y * H); ctx.rotate(tl.rot + t * tl.vr);
        ctx.fillStyle = 'rgba(236, 188, 66, 0.45)'; ctx.fillRect(-7, -18, 14, 36);
        ctx.strokeStyle = 'rgba(185, 30, 42, 0.72)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(-3, -10); ctx.lineTo(3, -3); ctx.lineTo(-3, 4); ctx.lineTo(2, 11); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    if (moodWeights.sunset > 0.005) {
      ctx.save(); ctx.globalAlpha = moodWeights.sunset; ctx.globalCompositeOperation = 'screen';
      const sun = ctx.createRadialGradient(W * 0.72, H * 0.34, 20, W * 0.72, H * 0.34, W * 0.7);
      sun.addColorStop(0, 'rgba(255, 212, 128, 0.32)'); sun.addColorStop(0.45, 'rgba(236, 134, 48, 0.16)'); sun.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 14; i++) {
        const baseY = H * (0.14 + (i / 14) * 0.74);
        ctx.strokeStyle = `rgba(255, 224, 150, ${0.09 + (i % 3) * 0.04})`; ctx.lineWidth = 1.2 + (i % 2) * 0.6;
        ctx.beginPath();
        for (let x = -40; x <= W + 40; x += 60) {
          const wy = baseY + Math.sin(x * 0.0038 - t * 1.4 + i * 0.7) * 34;
          if (x === -40) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    if (moodWeights.wip > 0.005) {
      ctx.save(); ctx.globalAlpha = moodWeights.wip;
      ctx.strokeStyle = 'rgba(20, 66, 255, 0.065)'; ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      const cg = ctx.createRadialGradient(W * 0.88, H * 0.18, 20, W * 0.88, H * 0.18, W * 0.45);
      cg.addColorStop(0, 'rgba(20, 66, 255, 0.08)'); cg.addColorStop(1, 'rgba(20, 66, 255, 0)');
      ctx.fillStyle = cg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ============================================================================
// COBALT PRISM CURSOR + TRAILING WATER WAKE RIPPLES + WIDE CLICK WATER WAVES
// ============================================================================
function initCursorAndWaterFx() {
  const cursor = document.getElementById('prismCursor');
  const fxCanvas = document.getElementById('fxCanvas');
  const fctx = fxCanvas.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  let mx = -200, my = -200, cx = -200, cy = -200;
  let lastWakeX = -200, lastWakeY = -200, lastWakeTime = 0;

  const clickWaves = []; // Large concentric ripples expanding far (up to 260px!)
  const wakeRipples = []; // Delicate water ripples trailing behind the moving cursor

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    fxCanvas.width = Math.round(W * dpr);
    fxCanvas.height = Math.round(H * dpr);
    fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    const t = e.target;
    const isArt = !!t.closest('.artwork-trigger, .pin-thumb-btn, .artist-plate-btn');
    const isHover = !isArt && !!t.closest('a, button, .reel-progress');
    cursor.classList.toggle('is-art', isArt);
    cursor.classList.toggle('is-hover', isHover);

    // Spawn delicate trailing water wake ripples as mouse glides across the water surface!
    const now = performance.now();
    const dist = Math.hypot(mx - lastWakeX, my - lastWakeY);
    if (dist > 18 && now - lastWakeTime > 36) {
      const ang = Math.atan2(my - lastWakeY, mx - lastWakeX);
      const speed = Math.min(2.2, dist / 24);
      wakeRipples.push({
        x: mx, y: my, born: now,
        dur: 760 + Math.random() * 240,
        maxR: 34 + speed * 26 + Math.random() * 14,
        ang,
        oval: 0.72 + Math.random() * 0.22,
      });
      if (wakeRipples.length > 42) wakeRipples.shift();
      lastWakeX = mx; lastWakeY = my; lastWakeTime = now;
    }
  });

  window.addEventListener('mousedown', (e) => {
    cursor.classList.add('is-down');
    // Spawn WIDE, multi-ring concentric water waves reaching far across the screen!
    const droplets = Array.from({ length: 12 }, (_, i) => {
      const ang = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.35;
      return { ang, dist: 75 + Math.random() * 115, r: 2.0 + Math.random() * 3.8 };
    });
    clickWaves.push({
      x: e.clientX,
      y: e.clientY,
      born: performance.now(),
      dur: 1280,
      maxR: 250,
      droplets,
    });

    // Play crisp water-drop '똑' on ALL clicks — background, artworks, AND inside Lightbox!
    // (Skip only the native <video> player element inside full-film modal so playback isn't interrupted.)
    const isVideoPlayer = !!e.target.closest('#fullFilmVideo');
    if (!isVideoPlayer) {
      playDropSfx();
    }
  });
  window.addEventListener('mouseup', () => cursor.classList.remove('is-down'));

  function loop(now) {
    cx += (mx - cx) * 0.22;
    cy += (my - cy) * 0.22;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;

    fctx.clearRect(0, 0, W, H);
    const isLight = activeMood === 'wip' && !document.getElementById('lightbox').classList.contains('is-open');

    // 1. Draw trailing gentle water wake ripples following the mouse cursor
    for (let i = wakeRipples.length - 1; i >= 0; i--) {
      const wk = wakeRipples[i];
      const p = (now - wk.born) / wk.dur;
      if (p >= 1) { wakeRipples.splice(i, 1); continue; }
      const ease = 1 - Math.pow(1 - p, 2.4);
      const r = 6 + ease * wk.maxR;
      const a = Math.sin(p * Math.PI) * (1 - p) * 0.58;

      fctx.save();
      fctx.translate(wk.x, wk.y);
      fctx.rotate(wk.ang);
      fctx.scale(1, wk.oval);

      // Outer gentle water ripple ring
      fctx.strokeStyle = isLight ? `rgba(20, 66, 255, ${a * 0.72})` : `rgba(130, 194, 255, ${a})`;
      fctx.lineWidth = 1.35 * (1 - p * 0.55);
      fctx.beginPath();
      fctx.arc(0, 0, r, 0, Math.PI * 2);
      fctx.stroke();

      // Inner trailing harmonic echo ring
      if (p > 0.12) {
        const r2 = Math.max(2, r * 0.62);
        fctx.strokeStyle = isLight ? `rgba(70, 128, 255, ${a * 0.45})` : `rgba(205, 232, 255, ${a * 0.65})`;
        fctx.lineWidth = 0.85;
        fctx.beginPath();
        fctx.arc(0, 0, r2, -Math.PI * 0.65, Math.PI * 0.65);
        fctx.stroke();
      }
      fctx.restore();
    }

    // 2. Draw WIDE expanding multi-ring water ripples on click (up to ~250px radius!)
    for (let i = clickWaves.length - 1; i >= 0; i--) {
      const cw = clickWaves[i];
      const p = (now - cw.born) / cw.dur;
      if (p >= 1) { clickWaves.splice(i, 1); continue; }

      // 4 staggered concentric water waves radiating far outward
      const ringDelays = [0.0, 0.11, 0.23, 0.36];
      const ringScales = [1.0, 0.82, 0.64, 0.46];
      ringDelays.forEach((delay, idx) => {
        if (p <= delay) return;
        const lp = Math.min(1, (p - delay) / (1 - delay));
        const ease = 1 - Math.pow(1 - lp, 2.8);
        const rad = 10 + ease * cw.maxR * ringScales[idx];
        const alpha = (1 - lp) * (idx === 0 ? 0.82 : idx === 1 ? 0.58 : idx === 2 ? 0.38 : 0.24);

        fctx.strokeStyle = isLight
          ? `rgba(20, 66, 255, ${alpha * 0.85})`
          : (idx % 2 === 0 ? `rgba(116, 184, 255, ${alpha})` : `rgba(200, 232, 255, ${alpha})`);
        fctx.lineWidth = (2.4 - idx * 0.45) * (1 - lp * 0.55);
        fctx.beginPath();
        fctx.arc(cw.x, cw.y, rad, 0, Math.PI * 2);
        fctx.stroke();

        // Bright water specular crescent shimmer on primary wave crest
        if (idx === 0) {
          fctx.strokeStyle = isLight ? `rgba(90, 145, 255, ${alpha * 0.5})` : `rgba(235, 246, 255, ${alpha * 0.72})`;
          fctx.lineWidth = 1.6;
          fctx.beginPath();
          fctx.arc(cw.x, cw.y, rad, -Math.PI * 0.78, -Math.PI * 0.28);
          fctx.stroke();
        }
      });

      // Radial water droplets spreading outward with the wide ripple
      const dropEase = 1 - Math.pow(1 - p, 2.6);
      const dropA = (1 - p) * 0.78;
      for (const d of cw.droplets) {
        const dx = cw.x + Math.cos(d.ang) * d.dist * dropEase;
        const dy = cw.y + Math.sin(d.ang) * d.dist * dropEase - dropEase * 12;
        fctx.fillStyle = isLight ? `rgba(20, 66, 255, ${dropA * 0.65})` : `rgba(175, 222, 255, ${dropA})`;
        fctx.beginPath();
        fctx.arc(dx, dy, d.r * (1 - p * 0.55), 0, Math.PI * 2);
        fctx.fill();
      }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

// ============================================================================
// HERO 45s VIDEO CONTROLLER + SMOOTH SCROLL AUDIO FADE-OUT
// ============================================================================
function initHeroController() {
  const video = document.getElementById('heroVideo');
  const titleCard = document.getElementById('heroTitleCard');
  const soundToggle = document.getElementById('soundToggle');
  const heroSoundBtn = document.getElementById('heroSoundBtn');
  const heroPlayBtn = document.getElementById('heroPlayBtn');
  const reelTime = document.getElementById('reelTime');
  const progressBar = document.getElementById('reelProgress');
  const progressFill = document.getElementById('reelProgressFill');
  const chips = Array.from(document.querySelectorAll('.chap-chip'));
  const heroEl = document.getElementById('intro');

  let curVol = 0;

  function syncSoundUi() {
    soundToggle.classList.toggle('is-on', soundEnabled);
    soundToggle.setAttribute('aria-pressed', String(soundEnabled));
    soundToggle.querySelector('.sound-text').textContent = soundEnabled ? 'SOUND ON' : 'SOUND OFF';
    heroSoundBtn.textContent = soundEnabled ? '라운지 사운드 끄기' : '라운지 사운드 켜기';
  }

  function toggleSound() {
    ensureAudioCtx();
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      video.muted = false;
      video.play().catch(() => {});
    } else {
      video.muted = true;
    }
    syncSoundUi();
  }

  soundToggle.addEventListener('click', toggleSound);
  heroSoundBtn.addEventListener('click', toggleSound);

  heroPlayBtn.addEventListener('click', () => {
    if (video.paused) { video.play().catch(() => {}); heroPlayBtn.textContent = '❚❚'; }
    else { video.pause(); heroPlayBtn.textContent = '▶'; }
  });

  chips.forEach(ch => {
    ch.addEventListener('click', () => {
      const targetT = parseFloat(ch.dataset.t || '0');
      if (video.readyState >= 1) video.currentTime = targetT;
      video.play().catch(() => {});
      heroPlayBtn.textContent = '❚❚';
    });
  });

  progressBar.addEventListener('click', (e) => {
    const r = progressBar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    video.currentTime = ratio * (video.duration || 45);
  });

  const fmt = (sec) => {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  function syncLoop() {
    const dur = video.duration || 45;
    const ct = video.currentTime || 0;
    progressFill.style.width = `${Math.min(100, (ct / dur) * 100)}%`;
    reelTime.textContent = `${fmt(ct)} / ${fmt(dur)}`;
    titleCard.classList.toggle('is-film-title', ct >= 39.2 && ct <= 44.7);

    let activeIdx = 0;
    chips.forEach((c, idx) => { if (ct >= parseFloat(c.dataset.t || '0') - 0.15) activeIdx = idx; });
    chips.forEach((c, idx) => c.classList.toggle('active', idx === activeIdx));

    // Smooth Scroll Audio Fade-Out when scrolling away from #intro!
    const rect = heroEl.getBoundingClientRect();
    const visibleRatio = Math.max(0, Math.min(1, rect.bottom / Math.max(1, window.innerHeight * 0.88)));
    const targetVol = soundEnabled ? visibleRatio : 0;
    curVol += (targetVol - curVol) * 0.08;
    if (curVol < 0.005) curVol = 0;
    video.volume = Math.max(0, Math.min(1, curVol));
    if (soundEnabled && curVol === 0) video.muted = true;
    else if (soundEnabled && curVol > 0.01 && video.muted) video.muted = false;

    requestAnimationFrame(syncLoop);
  }
  requestAnimationFrame(syncLoop);
}

// ============================================================================
// BOOK HOVER PREVIEW, ROOM FILTERING & SCROLL OBSERVER (MOODS + REVEALS)
// ============================================================================
function initBookAndScroll() {
  const previewImg = document.getElementById('bookPreviewImg');
  const previewCap = document.getElementById('bookPreviewCap');
  document.querySelectorAll('.toc-entry').forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (el.dataset.preview) previewImg.src = el.dataset.preview;
      if (el.dataset.cap) previewCap.textContent = el.dataset.cap;
    });
  });

  document.getElementById('openCoverBtn')?.addEventListener('click', () => openLightbox('cover'));
  document.getElementById('artistCoverBtn')?.addEventListener('click', () => openLightbox('cover'));

  // Room Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  const roomBlocks = document.querySelectorAll('.room-block');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      roomBlocks.forEach(room => {
        const show = f === 'all' || room.dataset.roomCat === f;
        room.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Scroll reveal
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.room-block, .pin-card').forEach(el => revObs.observe(el));

  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = ['intro', 'contents', 'chapter1', 'chapter2', 'artist']
    .map(id => document.getElementById(id)).filter(Boolean);

  function updateScrollMood() {
    const mid = window.innerHeight * 0.48;
    let curSec = 'intro';
    for (const s of sections) {
      const r = s.getBoundingClientRect();
      if (r.top <= mid && r.bottom >= mid * 0.4) curSec = s.id;
    }
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === curSec));

    // When scrolled down to Artist Profile or near page bottom, immediately restore deep cobalt mood!
    const artistSec = document.getElementById('artist');
    if (artistSec && artistSec.getBoundingClientRect().top < window.innerHeight * 0.72) {
      navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === 'artist'));
      setMood('cobalt');
      return;
    }

    // Fine-grained per-artwork mood crossfade (e.g. smoke -> marionette inside Room III)
    const targets = Array.from(document.querySelectorAll('[data-mood]:not(section)'))
      .filter(el => !el.closest('.is-hidden'));
    let bestEl = null, bestDist = Infinity;
    for (const el of targets) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) continue;
      const d = Math.abs((r.top + r.bottom) * 0.5 - mid);
      if (d < bestDist && d < window.innerHeight * 0.56) {
        bestDist = d; bestEl = el;
      }
    }
    if (bestEl && bestEl.dataset.mood) {
      setMood(bestEl.dataset.mood);
      return;
    }
    const secEl = document.getElementById(curSec);
    if (secEl && secEl.dataset.mood) setMood(secEl.dataset.mood);
  }

  window.addEventListener('scroll', updateScrollMood, { passive: true });
  updateScrollMood();

  // Copy email
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyFb = document.getElementById('copyFeedback');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || '';
    try { await navigator.clipboard.writeText(email); copyFb.textContent = `복사됨: ${email}`; }
    catch (_) { copyFb.textContent = `이메일: ${email}`; }
    setTimeout(() => { copyFb.textContent = ''; }, 3200);
  });
}

// ============================================================================
// INTERACTIVE LIGHTBOX INSPECTION ROOM
// - SILENT open & navigation (no sound effects!)
// - Click ANYWHERE outside main artwork frame (#lbFrameWrap) inside stage closes it!
// ============================================================================
let lbIndex = 0;
let lbMode = 'tilt';
let lbVariant = 'main';
let lbContrastSub = 'value';
let lbSplitPct = 50;

const lbEl = document.getElementById('lightbox');
const lbShell = document.getElementById('lbShell');
const lbStage = document.getElementById('lbStage');
const lbImg = document.getElementById('lbImg');
const lbArtBox = document.getElementById('lbArtBox');
const lbFrame = document.getElementById('lbFrameWrap');
const lbSpot = document.getElementById('lbSpotlight');
const lbShadowMask = document.getElementById('lbShadowMask');
const lbContrastImg = document.getElementById('lbContrastImg');
const lbLoupe = document.getElementById('lbLoupe');

function hexToRgba(hex, a) {
  const clean = (hex || '#4F84FF').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return `rgba(79, 132, 255, ${a})`;
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

function applyLightboxLighting(nx = 0.34, ny = 0.28, interactive = false) {
  const w = WORKS[lbIndex] || {};
  const pal = w.palette || ['#4F84FF', '#F2A83B'];
  const keyCol = hexToRgba(pal[0], 0.56);
  const rimCol = hexToRgba(pal[1] || pal[0], 0.34);
  const px = (nx * 100).toFixed(1);
  const py = (ny * 100).toFixed(1);
  const oppX = ((1 - nx) * 100).toFixed(1);
  const oppY = ((1 - ny) * 100).toFixed(1);

  // Strong multi-layer museum gallery spotlight (bright warm specular core + artwork-tinted halo + opposite rim bounce)
  lbSpot.style.background = `
    radial-gradient(circle 250px at ${px}% ${py}%, rgba(255, 250, 236, 0.54) 0%, ${keyCol} 36%, rgba(79, 132, 255, 0.16) 62%, transparent 80%),
    radial-gradient(circle 340px at ${oppX}% ${oppY}%, ${rimCol} 0%, transparent 72%)
  `;
  // Dramatic chiaroscuro corner shadow mask outside the spotlight cone so the beam pops unmistakably!
  if (lbShadowMask) {
    lbShadowMask.style.background = `radial-gradient(circle 360px at ${px}% ${py}%, rgba(0, 0, 0, 0) 0%, rgba(4, 7, 18, 0.24) 56%, rgba(2, 4, 12, 0.72) 100%)`;
  }
  if (lbArtBox) {
    const sx = ((0.5 - nx) * 34).toFixed(1);
    const sy = ((0.5 - ny) * 26 + 22).toFixed(1);
    lbArtBox.style.boxShadow = `${sx}px ${sy}px 76px rgba(0, 0, 0, 0.85), 0 0 42px ${hexToRgba(pal[0], 0.36)}`;
  }
  if (interactive) {
    const rx = (0.5 - ny) * 12;
    const ry = (nx - 0.5) * 14;
    lbFrame.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.02)`;
  }
}

function setContrastSplit(pct) {
  lbSplitPct = Math.max(4, Math.min(96, pct));
  if (lbArtBox) lbArtBox.style.setProperty('--split', `${lbSplitPct.toFixed(1)}%`);
}

function syncContrastLabels() {
  const lt = document.getElementById('lbContrastLeftTag');
  const rt = document.getElementById('lbContrastRightTag');
  if (!lt || !rt) return;
  if (lbContrastSub === 'value') {
    lt.textContent = 'VALUE · 명도 대비';
    rt.textContent = 'CHROMA · 색채 강조';
  } else if (lbContrastSub === 'vivid') {
    lt.textContent = 'MUTED · 저채도 원톤';
    rt.textContent = 'VIVID · 고채도 부스트';
  } else {
    lt.textContent = 'COMPLEMENT · 보색 반전';
    rt.textContent = 'ORIGINAL · 원화 대비';
  }
}

function renderLightboxWork() {
  const w = WORKS[lbIndex];
  if (!w) return;
  const imgSrc = (lbVariant === 'alt' && w.altSrc) ? w.altSrc : w.src;
  lbImg.src = imgSrc;
  lbImg.alt = w.titleKr;
  if (lbContrastImg) lbContrastImg.src = imgSrc;

  const lbEyeCanvas = document.getElementById('lbEyeCanvas');
  if (lbEyeCanvas) {
    const key = (lbVariant === 'main' && w.eyeKey) ? w.eyeKey : '';
    lbEyeCanvas.dataset.eyeKey = key;
    if (!key) {
      const ectx = lbEyeCanvas.getContext('2d');
      ectx && ectx.clearRect(0, 0, lbEyeCanvas.width, lbEyeCanvas.height);
    }
  }

  document.getElementById('lbPlateNum').textContent = w.plate;
  document.getElementById('lbTitleMini').textContent = w.titleEn;
  document.getElementById('lbMagIssue').textContent = w.plate;
  const magCat = document.getElementById('lbMagCat');
  if (magCat) magCat.textContent = w.catLabel;
  document.getElementById('lbMagTitle').textContent = w.titleEn.toUpperCase();
  const magTitleKr = document.getElementById('lbMagTitleKr');
  if (magTitleKr) magTitleKr.textContent = `${w.titleKr} · ${w.stageLabel}`;
  const magSwatches = document.getElementById('lbMagSwatches');
  if (magSwatches) {
    magSwatches.innerHTML = (w.palette || []).map(c => `<i style="background:${c}" title="${c}"></i>`).join('');
  }
  const cPal = document.getElementById('lbContrastPalette');
  if (cPal) {
    cPal.innerHTML = (w.palette || []).map(c =>
      `<span class="lb-cp-chip"><span class="lb-cp-dot" style="background:${c}"></span>${c.toUpperCase()}</span>`
    ).join('');
  }

  document.getElementById('lbCategory').textContent = w.catLabel;
  document.getElementById('lbStageBadge').textContent = w.stageLabel;
  document.getElementById('lbTitleKr').textContent = w.titleKr;
  document.getElementById('lbTitleEn').textContent = w.titleEn;
  document.getElementById('lbConcept').textContent = w.concept;
  document.getElementById('lbAnalysis').textContent = w.analysis;

  document.getElementById('lbSwatches').innerHTML = swatchesHtml(w);
  document.getElementById('lbTags').innerHTML = tagsHtml(w);

  const vBar = document.getElementById('lbVariantBar');
  if (w.altSrc) {
    vBar.hidden = false;
    vBar.querySelectorAll('.variant-pill').forEach(b => b.classList.toggle('active', b.dataset.variant === lbVariant));
  } else {
    vBar.hidden = true;
  }

  if (lbMode === 'tilt') applyLightboxLighting(0.34, 0.28, false);
  setContrastSplit(50);
}

function openLightbox(workId) {
  const idx = WORKS.findIndex(w => w.id === workId);
  lbIndex = idx >= 0 ? idx : 0;
  lbVariant = 'main';
  renderLightboxWork();
  lbEl.classList.add('is-open');
  lbEl.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lbEl.classList.remove('is-open');
  lbEl.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lbFrame.style.transform = '';
  lbLoupe.classList.remove('is-active');
}

function initLightbox() {
  lbShell.dataset.mode = lbMode;
  lbShell.dataset.csub = lbContrastSub;
  syncContrastLabels();

  document.getElementById('lbCloseBtn').addEventListener('click', closeLightbox);
  document.getElementById('lbBackdrop').addEventListener('click', closeLightbox);

  // CLICK ANYWHERE OUTSIDE THE MAIN ARTWORK FRAME (#lbFrameWrap) TO CLOSE LIGHTBOX!
  lbStage.addEventListener('click', (e) => {
    if (!e.target.closest('#lbFrameWrap, .lb-nav')) {
      closeLightbox();
    }
  });

  document.getElementById('lbPrev').addEventListener('click', (e) => {
    e.stopPropagation();
    lbIndex = (lbIndex - 1 + WORKS.length) % WORKS.length;
    lbVariant = 'main';
    renderLightboxWork();
  });
  document.getElementById('lbNext').addEventListener('click', (e) => {
    e.stopPropagation();
    lbIndex = (lbIndex + 1) % WORKS.length;
    lbVariant = 'main';
    renderLightboxWork();
  });

  document.querySelectorAll('.lb-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lb-mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      lbMode = btn.dataset.mode;
      lbShell.dataset.mode = lbMode;
      lbFrame.style.transform = '';
      if (lbArtBox) lbArtBox.style.boxShadow = '';
      lbLoupe.classList.remove('is-active');
      if (lbMode === 'tilt') applyLightboxLighting(0.34, 0.28, false);
      if (lbMode === 'contrast') setContrastSplit(50);
    });
  });

  document.querySelectorAll('.lb-csub-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.lb-csub-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      lbContrastSub = btn.dataset.csub;
      lbShell.dataset.csub = lbContrastSub;
      syncContrastLabels();
    });
  });

  const zenBtn = document.getElementById('lbZenBtn');
  zenBtn.addEventListener('click', () => {
    const on = lbShell.classList.toggle('is-zen');
    zenBtn.classList.toggle('active', on);
    zenBtn.setAttribute('aria-pressed', String(on));
  });

  document.querySelectorAll('.variant-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      lbVariant = btn.dataset.variant;
      renderLightboxWork();
    });
  });

  lbFrame.addEventListener('mousemove', (e) => {
    const r = lbFrame.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));

    if (lbMode === 'tilt') {
      applyLightboxLighting(nx, ny, true);
    } else if (lbMode === 'loupe') {
      const ir = lbImg.getBoundingClientRect();
      const ix = (e.clientX - ir.left) / ir.width;
      const iy = (e.clientY - ir.top) / ir.height;
      if (ix >= 0 && ix <= 1 && iy >= 0 && iy <= 1) {
        const zoom = 2.5;
        lbLoupe.classList.add('is-active');
        lbLoupe.style.left = `${e.clientX - r.left}px`;
        lbLoupe.style.top = `${e.clientY - r.top}px`;
        lbLoupe.style.backgroundImage = `url("${lbImg.src}")`;
        lbLoupe.style.backgroundSize = `${ir.width * zoom}px ${ir.height * zoom}px`;
        lbLoupe.style.backgroundPosition = `${-(ix * ir.width * zoom - 98)}px ${-(iy * ir.height * zoom - 98)}px`;
      } else {
        lbLoupe.classList.remove('is-active');
      }
    } else if (lbMode === 'contrast' && lbArtBox) {
      const ir = lbArtBox.getBoundingClientRect();
      if (e.clientX >= ir.left && e.clientX <= ir.right && e.clientY >= ir.top && e.clientY <= ir.bottom) {
        setContrastSplit(((e.clientX - ir.left) / ir.width) * 100);
      }
    }
  });

  lbFrame.addEventListener('mouseleave', () => {
    lbFrame.style.transform = '';
    lbLoupe.classList.remove('is-active');
    if (lbMode === 'tilt') applyLightboxLighting(0.34, 0.28, false);
  });

  window.addEventListener('keydown', (e) => {
    if (!lbEl.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') document.getElementById('lbPrev').click();
    else if (e.key === 'ArrowRight') document.getElementById('lbNext').click();
  });
}

// ============================================================================
// DEDICATED FULL-FILM CINEMA THEATER MODAL (45s UNOBSTRUCTED VIEWING)
// ============================================================================
function initFilmModal() {
  const modal = document.getElementById('filmModal');
  const backdrop = document.getElementById('filmModalBackdrop');
  const closeBtn = document.getElementById('filmCloseBtn');
  const restartBtn = document.getElementById('filmRestartBtn');
  const fullVideo = document.getElementById('fullFilmVideo');
  const heroVideo = document.getElementById('heroVideo');
  if (!modal || !fullVideo) return;

  function openFilmModal() {
    if (heroVideo && !heroVideo.paused) heroVideo.pause();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    fullVideo.currentTime = 0;
    fullVideo.muted = false;
    fullVideo.volume = 1.0;
    fullVideo.play().catch(() => {});
  }

  function closeFilmModal() {
    fullVideo.pause();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (heroVideo) heroVideo.play().catch(() => {});
  }

  document.getElementById('openFilmModalBtn')?.addEventListener('click', openFilmModal);
  document.getElementById('artistFilmBtn')?.addEventListener('click', openFilmModal);
  closeBtn?.addEventListener('click', closeFilmModal);
  backdrop?.addEventListener('click', closeFilmModal);
  restartBtn?.addEventListener('click', () => {
    fullVideo.currentTime = 0;
    fullVideo.play().catch(() => {});
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeFilmModal();
  });
}

// ============================================================================
// BIREFNET 2.5D INTERACTIVE PARALLAX ENGINE (6 CUTOUT PLATES)
// ============================================================================
function initBiRefNetParallax() {
  const frames = Array.from(document.querySelectorAll('.depth-25d')).map((el, idx) => ({
    el,
    tx: 0, ty: 0,
    cx: 0, cy: 0,
    hover: false,
    phase: idx * 1.37,
  }));
  if (!frames.length) return;

  frames.forEach((f) => {
    const trigger = f.el.closest('.artwork-trigger') || f.el;
    trigger.addEventListener('mousemove', (e) => {
      if (f.el.classList.contains('is-flat')) return;
      const r = f.el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      f.hover = true;
      f.el.classList.add('is-active');
      f.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      f.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    });
    trigger.addEventListener('mouseleave', () => {
      f.hover = false;
      f.el.classList.remove('is-active');
      f.tx = 0; f.ty = 0;
    });
  });

  const t0 = performance.now();
  function tick(now) {
    const t = (now - t0) * 0.001;
    const vh = window.innerHeight;
    for (const f of frames) {
      if (f.el.classList.contains('is-flat')) continue;
      const r = f.el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) continue;
      const targetX = f.hover ? f.tx : Math.sin(t * 0.65 + f.phase) * 0.16;
      const targetY = f.hover ? f.ty : Math.cos(t * 0.52 + f.phase) * 0.12;
      f.cx += (targetX - f.cx) * 0.11;
      f.cy += (targetY - f.cy) * 0.11;
      f.el.style.setProperty('--px', f.cx.toFixed(4));
      f.el.style.setProperty('--py', f.cy.toFixed(4));
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ============================================================================
// REAL-PIXEL LIVE2D EYE GAZE TRACKING & ORGANIC BLINK ENGINE (file:// SAFE!)
// ============================================================================
const LIVE_EYES_META = {
  '01_cobalt_lily': {
    width: 1131, height: 1600,
    eyes: [
      {
        side: 'L', bbox: [339, 603, 248, 120],
        poly_local: [[39,65],[79,45],[129,39],[177,43],[209,59],[173,78],[127,81],[79,77]],
        iris_local: [129, 57, 36, 28], max_dx: 13, max_dy: 5, lash_color: [22, 26, 56],
      },
      {
        side: 'R', bbox: [669, 567, 248, 118],
        poly_local: [[39,73],[79,47],[129,39],[177,43],[209,57],[171,77],[127,79],[79,77]],
        iris_local: [125, 58, 36, 27], max_dx: 13, max_dy: 5, lash_color: [22, 26, 56],
      },
    ],
  },
  '00_cobalt_cover': {
    width: 1920, height: 1080,
    eyes: [
      {
        side: 'L', bbox: [606, 451, 140, 75],
        poly_local: [[24,25],[56,24],[90,32],[116,45],[86,51],[52,48],[30,39]],
        iris_local: [52, 34, 21, 17], max_dx: 11, max_dy: 4, lash_color: [4, 10, 34],
      },
      {
        side: 'R', bbox: [782, 466, 146, 74],
        poly_local: [[24,29],[58,24],[94,26],[122,31],[96,47],[60,50],[32,41]],
        iris_local: [59, 34, 22, 18], max_dx: 11, max_dy: 4, lash_color: [4, 10, 34],
      },
    ],
  },
};

function initLive2DEyes() {
  const eyeCache = {};
  for (const key of Object.keys(LIVE_EYES_META)) {
    eyeCache[key] = {};
    for (const side of ['L', 'R']) {
      for (const part of ['sclera', 'iris', 'lid']) {
        const img = new Image();
        img.src = `assets/eyes/${key}/${part}_${side}.png`;
        eyeCache[key][`${part}_${side}`] = img;
      }
    }
  }

  let pointerX = window.innerWidth * 0.5;
  let pointerY = window.innerHeight * 0.5;
  let pointerActive = false;
  window.addEventListener('mousemove', (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    pointerActive = true;
  }, { passive: true });

  const states = new WeakMap();
  function getState(canvas) {
    let st = states.get(canvas);
    if (!st) {
      st = { gx: 0, gy: 0 };
      states.set(canvas, st);
    }
    return st;
  }

  function renderEyeCanvas(canvas, key, nowSec) {
    const meta = LIVE_EYES_META[key];
    const imgs = eyeCache[key];
    if (!meta || !imgs) return;
    if (!imgs.sclera_L.complete || !imgs.sclera_L.naturalWidth) return;

    if (canvas.width !== meta.width || canvas.height !== meta.height) {
      canvas.width = meta.width;
      canvas.height = meta.height;
    }

    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;

    const st = getState(canvas);

    // Gaze vector from portrait's eyes to viewport pointer (+ gentle organic idle micro-drift; no blinking)
    const e0 = meta.eyes[0].bbox, e1 = meta.eyes[1].bbox;
    const eyeNormX = ((e0[0] + e0[2] * 0.5) + (e1[0] + e1[2] * 0.5)) * 0.5 / meta.width;
    const eyeNormY = ((e0[1] + e0[3] * 0.5) + (e1[1] + e1[3] * 0.5)) * 0.5 / meta.height;
    const eyeScreenX = r.left + eyeNormX * r.width;
    const eyeScreenY = r.top + eyeNormY * r.height;

    const idleX = Math.sin(nowSec * 0.62) * 0.16;
    const idleY = Math.cos(nowSec * 0.45) * 0.10;
    const tgtGx = pointerActive
      ? Math.max(-0.92, Math.min(0.92, (pointerX - eyeScreenX) / 420)) * 0.85 + idleX * 0.35
      : idleX;
    const tgtGy = pointerActive
      ? Math.max(-0.85, Math.min(0.85, (pointerY - eyeScreenY) / 340)) * 0.78 + idleY * 0.35
      : idleY;

    st.gx += (tgtGx - st.gx) * 0.11;
    st.gy += (tgtGy - st.gy) * 0.11;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const eye of meta.eyes) {
      const side = eye.side;
      const sc = imgs[`sclera_${side}`];
      const ir = imgs[`iris_${side}`];
      if (!sc || !ir || !sc.naturalWidth) continue;

      const [bx, by] = eye.bbox;
      const dx = st.gx * eye.max_dx;
      const dy = st.gy * eye.max_dy;

      ctx.save();
      ctx.translate(bx, by);

      // 1. Clean painted sclera base
      ctx.drawImage(sc, 0, 0);

      // 2. Shifted original painted iris clipped strictly inside eye opening polygon (smooth gaze only)
      ctx.save();
      ctx.beginPath();
      eye.poly_local.forEach(([px, py], i) => {
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(ir, dx, dy);
      ctx.restore();
      ctx.restore();
    }
  }

  function tick(nowMs) {
    const nowSec = nowMs * 0.001;
    const vh = window.innerHeight;
    const lbOpen = lbEl && lbEl.classList.contains('is-open');

    if (lbOpen) {
      const lbCanvas = document.getElementById('lbEyeCanvas');
      if (lbCanvas && lbCanvas.dataset.eyeKey && lbMode !== 'loupe') {
        renderEyeCanvas(lbCanvas, lbCanvas.dataset.eyeKey, nowSec);
      }
    } else {
      document.querySelectorAll('.live-eye-wrap').forEach((wrap) => {
        const key = wrap.dataset.eyeKey;
        const canvas = wrap.querySelector('.live-eye-canvas');
        if (!key || !canvas) return;
        const r = wrap.getBoundingClientRect();
        if (r.bottom < -60 || r.top > vh + 60) return;
        renderEyeCanvas(canvas, key, nowSec);
      });
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ============================================================================
// BOOT
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderGallery();
  initBiRefNetParallax();
  initLive2DEyes();
  initAmbientStage();
  initCursorAndWaterFx();
  initHeroController();
  initBookAndScroll();
  initLightbox();
  initFilmModal();
});

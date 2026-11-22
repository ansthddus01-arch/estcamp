# 프로젝트 규칙: Figma → Next.js + Tailwind CSS

이 문서는 피그마 디자인을 코드로 옮길 때 따르는 기준이다.
디자인과 이 문서가 충돌하면 **피그마를 우선**하고, 차이를 작업 보고에 남긴다.

## 1. 기술 스택

| 항목 | 기준 |
| --- | --- |
| 프레임워크 | Next.js 16 (App Router) |
| UI | React 19, TypeScript (`strict`) |
| 스타일 | Tailwind CSS 4 (`@theme` 기반 CSS 설정, `tailwind.config` 사용 안 함) |
| 모션 | 반복 배경 모션은 CSS, 등장·인터랙션·전환은 Motion(`motion/react`). 그 외 라이브러리는 합의 후 추가 |
| 런타임 | Node.js 20.9 이상 |

## 2. 폴더 구조

```text
src/
  app/            # 라우트, layout, globals.css
  components/
    ui/           # Button 등 재사용 기본 요소
    sections/     # Hero 등 페이지 섹션
    motion/       # StarField 등 모션 컴포넌트
  lib/            # 유틸리티
  constants/      # 정적 콘텐츠, 모션 수치
public/
  images/
  fonts/
```

- 컴포넌트 파일은 `PascalCase.tsx`, 유틸리티는 `camelCase.ts`로 쓴다.
- 기본은 Server Component다. `"use client"`는 상태, 이벤트, 브라우저 API가 필요한 가장 작은 단위에만 붙인다.
- `any`를 쓰지 않는다. props는 컴포넌트 파일 안에 타입으로 정의한다.

## 3. 피그마 구현 절차

1. 피그마 링크에서 `fileKey`와 `nodeId`를 확인한다.
2. 스크린샷, 디자인 컨텍스트, 변수(토큰)를 먼저 읽는다.
3. 색상, 타이포, 간격, 라운드를 `globals.css`의 `@theme`에 등록한다.
4. 반복되는 요소를 컴포넌트로 나눈 뒤 섹션을 조립한다.
5. 피그마가 생성한 코드는 **참고용**이다. 절대 좌표 레이아웃을 그대로 쓰지 않고 Flex/Grid로 다시 작성한다.
6. 구현 화면을 피그마 스크린샷과 나란히 비교해 차이를 수정한다.

### 디자인 정확도

- 색상, 폰트 크기, 굵기, 행간, 자간, 간격, 라운드, 그림자는 피그마 값과 일치시킨다.
- 피그마 변수가 있으면 변수명을 토큰 이름에 반영한다.
- 임의 값(`w-[437px]`)은 토큰으로 표현할 수 없는 일회성 수치에만 쓴다. 같은 값이 2번 이상 나오면 토큰으로 올린다.
- 색상 하드코딩(`text-[#123456]`)은 금지한다.
- 피그마에 없는 상태(hover, focus, 빈 값 등)는 기존 스타일에 맞춰 보완하고 보고한다.

### 에셋

- 이미지는 `next/image`, 폰트는 `next/font/local`을 사용한다.
- 아이콘과 단순 도형은 SVG, 사진은 WebP/AVIF로 쓴다.
- 첫 화면의 핵심 이미지(LCP)에는 `priority`를 지정한다.
- 의미 있는 이미지에는 `alt`를 작성하고, 장식 이미지는 `alt=""`로 둔다.

## 4. 반응형

- 모바일 우선으로 작성한다 (`기본 → md: → xl:`).
- 피그마에 있는 프레임 폭을 기준으로 breakpoint를 정한다. 프레임이 하나뿐이면 390 / 768 / 1440px을 기준으로 검수한다.
- 어떤 폭에서도 페이지 가로 스크롤이 생기면 안 된다.
- 한글 문단과 제목에는 `word-break: keep-all`을 적용한다.
- 화면 높이는 `100vh` 대신 `100dvh`를 쓴다.

## 5. 모션 규칙

참고: [대교 써밋 체험존](https://summit.daekyo.com/V2/exp_zone/)의 배경 모션.
**모션의 리듬과 수치만 참고하고, 해당 사이트의 이미지, 폰트, 문구, 레이아웃은 가져오지 않는다.**

### 모션 콘셉트

어두운 우주 배경 위로 작은 별이 조용히 깜빡이고, 간헐적으로 푸른 유성이 대각선으로 지나간다.
콘텐츠는 짧게 내려앉고, 포인트 오브제만 천천히 떠 있다. 배경은 항상 콘텐츠보다 조용해야 한다.

### 도구 선택

- **CSS:** 별 깜빡임, 유성, 부유 오브제처럼 상태와 무관한 반복 모션.
- **Motion:** 섹션 등장(`whileInView`), hover/tap, 탭·슬라이더 전환(`AnimatePresence`), 스프링 모션.
- Motion은 `LazyMotion`과 `m` 컴포넌트로 사용해 번들을 줄이고, `MotionConfig reducedMotion="user"`를 앱 전체에 적용한다.
- Motion을 쓰는 컴포넌트만 Client Component로 분리한다. 섹션 전체를 `"use client"`로 만들지 않는다.
- 스크롤 고정형 연출이 많아지면 GSAP + ScrollTrigger 도입을 먼저 제안한다.

### 배경 요소 (아래 수치보다 우선)

- 유성, 별빛, 배경 점은 코드로 새로 만들지 않고 **피그마 배경 요소**를 쓴다. 위치 데이터는 `src/constants/space.ts`에 있다.
- 유성은 피그마 위치를 중심으로 자기 방향을 따라 지나가고, 별빛은 커졌다 작아지며, 점은 일부만 은은하게 깜빡인다.
- 모션 줄이기 환경에서는 피그마 시안과 같은 정지 화면을 보여준다.

### 모션 수치

| 요소 | 동작 | 시간 / 이징 | 수치 |
| --- | --- | --- | --- |
| 작은 별 | opacity 0 → 1 → 0 | 2s, ease-in-out, 무한 | 2×2px, 흰색, PC 100개 / 모바일 40개, 지연 0~2s 랜덤 |
| 포인트 별 | opacity 0 → 1 → 0 | 2s, ease-in-out, 무한 | 45° 회전, 화면당 1개 |
| 유성 | 오른쪽 아래 대각선 이동 | 3s, ease-in-out | 이동 800px, 45° |
| 유성 꼬리 | 길이 0 → 100px → 0 | 3s, 30% 지점 최대 | 높이 2px, `rgb(95 145 255)` → 투명 |
| 유성 머리 빛 | 십자 빛 0 → 30px → 0 | 3s, 50% 지점 최대 | glow `rgb(105 155 255)` 6px |
| 유성 생성 | 묶음 생성 | 3s 간격 | PC 5개 / 모바일 2개, 지연 0~1s 랜덤 |
| 제목 등장 | 위에서 내려오며 fade | 0.8s, linear | Y -10% → 0, 부제 0.5s 후 / 제목 0.8s 후 |
| 텍스트 전환 | 좌우에서 fade | 1s | X ±10% → 0 |
| 부유 오브제 | 위아래 반복 | 2.8s, ease-in-out, 무한 | Y 0 → -3% → 0 (큰 일러스트 기준) |
| 버튼 hover | 상태 전환 | 0.2s, ease-in-out | 이동 또는 색상 |

### 구현 규칙 (참고 사이트에서 개선할 점)

- **`width`를 애니메이션하지 않는다.** 유성 꼬리와 빛은 `transform: scaleX()`로 구현한다. 움직여도 되는 속성은 `transform`과 `opacity`뿐이다.
- 유성은 이동(바깥 요소)과 꼬리 길이(안쪽 요소)를 분리한다. 한 요소에 `transform` 애니메이션을 겹치지 않는다.
- 유성은 고정 타이머가 아니라 **`animationend`에서 제거**한다. 랜덤 지연이 있으면 고정 3초 제거 시 비행 도중 잘린다.
- 별 위치는 **시드 기반 난수로 고정**한다. 렌더 중 `Math.random()`을 쓰면 hydration 오류가 난다.
- 타이머는 cleanup에서 반드시 해제하고, 탭이 숨겨지면(`visibilitychange`) 유성 생성을 멈춘다.
- 별 배경은 우주 배경 구간 안에서 `sticky top-0 h-dvh`로 화면을 따라오게 하고, `pointer-events-none`과 `aria-hidden`을 적용한다. 부모에는 `overflow-hidden` 대신 `overflow-clip`을 쓴다.
- `filter: drop-shadow`는 유성에만 쓴다. 작은 별에는 쓰지 않는다.
- `prefers-reduced-motion: reduce`에서는 유성과 부유 모션을 끄고, 별은 고정된 낮은 투명도로 표시하며, 콘텐츠는 즉시 보이게 한다.

### 기준 CSS

```css
@import "tailwindcss";

@theme {
  --color-meteor: rgb(95 145 255);
  --color-meteor-glow: rgb(105 155 255);

  --animate-twinkle: twinkle 2s ease-in-out infinite;
  --animate-float: float 2.8s ease-in-out infinite;
  --animate-slide-in-down: slide-in-down 0.8s linear both;
  --animate-slide-in-left: slide-in-left 1s both;
  --animate-slide-in-right: slide-in-right 1s both;
  --animate-meteor-flight: meteor-flight 3s ease-in-out both;
  --animate-meteor-tail: meteor-tail 3s ease-in-out both;
  --animate-meteor-spark: meteor-spark 3s ease-in-out both;

  @keyframes twinkle {
    0%, 100% { opacity: 0; }
    50% { opacity: 1; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10%); }
  }
  @keyframes slide-in-down {
    from { opacity: 0; transform: translateY(-10%); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes slide-in-left {
    from { opacity: 0; transform: translateX(-10%); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes slide-in-right {
    from { opacity: 0; transform: translateX(10%); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes meteor-flight {
    from { transform: translate(0, 0) rotate(45deg); }
    to { transform: translate(800px, 800px) rotate(45deg); }
  }
  @keyframes meteor-tail {
    0%, 100% { transform: scaleX(0); }
    30% { transform: scaleX(1); }
  }
  @keyframes meteor-spark {
    0%, 100% { transform: translateX(50%) rotate(var(--spark-angle)) scaleX(0); }
    50% { transform: translateX(50%) rotate(var(--spark-angle)) scaleX(1); }
  }
}

@media (prefers-reduced-motion: reduce) {
  .motion-star { animation: none; opacity: 0.5; }
  .motion-meteor { display: none; }
  .motion-float { animation: none; }
  .motion-enter { animation: none; opacity: 1; transform: none; }
}
```

## 6. 접근성과 품질

- 시맨틱 태그(`header`, `main`, `section`, `nav`, `footer`)와 올바른 제목 순서를 지킨다.
- 클릭 요소는 `button` 또는 `Link`를 쓰고, 키보드 포커스를 눈에 보이게 한다.
- 별 배경 위 텍스트도 명도 대비 4.5:1 이상을 유지한다.

## 7. 완료 기준

- [ ] `npm run lint`와 `npm run build`가 통과한다.
- [ ] 390 / 768 / 1440px에서 피그마와 비교했고 가로 스크롤이 없다.
- [ ] 콘솔 오류와 hydration 경고가 없다.
- [ ] 유성 DOM이 시간이 지나도 계속 늘어나지 않는다.
- [ ] `prefers-reduced-motion` 환경에서 콘텐츠가 모두 보인다.
- [ ] 피그마와 달라진 부분을 보고했다.

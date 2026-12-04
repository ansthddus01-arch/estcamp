import type { Crop } from "@/components/ui/CropImage";

export const NAV_ITEMS = [
  { label: "이스트 캠프", href: "#steps" },
  { label: "이스트 스쿨", href: "#curriculum" },
  { label: "이스트 스토리", href: "#benefits" },
  { label: "내일배움카드", href: "#requirements" },
] as const;

type Benefit = {
  title: string;
  description: string;
  icon: string;
  crop?: Crop;
  iconClassName?: string;
  iconFit?: string;
};

export const BENEFIT_ROWS: Benefit[][] = [
  [
    {
      title: "1:1 커리어컨설팅",
      description: "취업준비생들에게 제공되는 전문 상담사의 자소서 첨삭과 모의면잡 3회",
      icon: "/images/benefit-consulting.png",
      iconClassName: "h-[50px] w-[72px] md:h-[63px] md:w-[90px]",
      iconFit: "object-fill object-bottom",
    },
    {
      title: "서류전형우대",
      description: "훈련생 및 수강생 우대 전용 베스트 셀러 저자 직장 교재와 온라인 강의권",
      icon: "/images/benefit-ticket.png",
      crop: { left: -5.36, top: -7.09, width: 110.7, height: 117.19 },
    },
    {
      title: "고사양 장비대여",
      description: "최종 수강생들에게 고성능 노트북과 최신 소프트웨어 라이선스 제공",
      icon: "/images/benefit-laptop.png",
      crop: { left: -5.53, top: 0, width: 119.62, height: 100 },
    },
  ],
  [
    {
      title: "훈련장려금 지급",
      description: "모든 수강생들에게 매월 최대 500,000원 (출석률 80% 이상)",
      icon: "/images/benefit-cash.png",
    },
    {
      title: "수강료 전액 무료",
      description: "일부 수강생들에게 1,500만원 상당의 교육비 국가 전액 지원",
      icon: "/images/benefit-coins.png",
      crop: { left: -23.07, top: -14.39, width: 141.44, height: 131.33 },
    },
  ],
];

export type Course = {
  label: string;
  titleLines: [string, string];
  descriptionLines: [string, string];
  image: string;
  imageAlt: string;
  crop?: Crop;
};

/* iOS and Guardians copy is a draft because the Figma text could not be read. */
export const COURSES: Course[] = [
  {
    label: "Frontend",
    titleLines: ["아이디어를 화면 위에", "프론트엔드 개발"],
    descriptionLines: ["사용자와 만나는 웹 서비스를", "직접 설계하고 구현하는 경험."],
    image: "/images/frontend.png",
    imageAlt: "HTML, CSS, JavaScript, React 아이콘과 서버로 구성된 프론트엔드 개발 일러스트",
    crop: { left: -5.88, top: 0.06, width: 111.66, height: 111.58 },
  },
  {
    label: "iOS",
    titleLines: ["내 손안의 서비스를", "iOS 앱 개발"],
    descriptionLines: ["Swift와 Xcode로 아이폰 앱을", "직접 만들어 보는 경험."],
    image: "/images/course-ios.png",
    imageAlt: "아이폰과 Swift, App Store, Xcode 아이콘으로 구성된 iOS 앱 개발 일러스트",
  },
  {
    label: "Guardians",
    titleLines: ["서비스를 안전하게 지키는", "가디언즈 인프라 보안"],
    descriptionLines: ["클라우드와 서버 환경을", "구축하고 보호하는 경험."],
    image: "/images/course-guardians.png",
    imageAlt: "서버와 클라우드, 보안 방패, AWS, Docker, Linux 아이콘으로 구성된 인프라 보안 일러스트",
  },
];

export type Requirement = {
  title: string;
  lines: string[];
  image: string;
  imageAlt: string;
  crop?: Crop;
};

export const REQUIREMENTS: Requirement[] = [
  {
    title: "국민내일배움카드 발급이 가능하신 분",
    lines: ["고용 24 검색창 아래의", "국민내일배움카드 → 국민내일배움카드 발급 → 발급신청"],
    image: "/images/req-card.png",
    imageAlt: "내일배움카드 발급 가능을 뜻하는 체크 표시 일러스트",
    crop: { left: -16.28, top: -13.97, width: 130.25, height: 124.26 },
  },
  {
    title: "5년 이내 KDT 수강 이력이 없는 분",
    lines: [
      "고용 24 로그인 → 나의 정보 → 나의 훈련 이력",
      "위와 같이 확인 후 이전 KDT 과정 수강 이력(수료, 하차, 포기 모두 포함)이 있다면,",
      "신청이 불가한 것은 아니나 자비 부담금 발생합니다.",
    ],
    image: "/images/req-training.png",
    imageAlt: "K-디지털 트레이닝 수강 이력 없음을 뜻하는 모니터 일러스트",
    crop: { left: -20.12, top: -11.45, width: 137.2, height: 122.91 },
  },
  {
    title: "평일 9 TO 6 교육 참여가 가능한 분",
    lines: [
      "고용 24 평일 주 5일(공휴일 제외) 9:00 ~ 18:00 풀타임 강의로 진행",
      "풀타임으로 온전히 참여하실 수 있는 분들을 우선 대상으로 선발",
      "학교/직장과 병행하더라도 수강시간 확보가 가능하신 경우에 교육 참여가 가능",
    ],
    image: "/images/req-schedule.png",
    imageAlt: "평일 교육 일정을 나타내는 일러스트",
    crop: { left: -6.46, top: -3.99, width: 106.48, height: 103.99 },
  },
  {
    title: "졸업까지 남은 연한이 2년 이내인 분",
    lines: [
      "· 4년제 대학 재학생 - 2학년 2학기 종료 시부터 지원가능",
      "· 3년제 대학 재학생 - 1학년 2학기 종료 시부터 지원가능",
      "· 2년제 대학 재학생 - 1학년 입학 시부터 지원가능",
    ],
    image: "/images/req-graduation.png",
    imageAlt: "학사모와 책 위에 2년 이내라고 적힌 달력 일러스트",
  },
];

/* Draft answers based on the page copy and public KDT guidance. Confirm with the operations team before launch. */
export const FAQ_ITEMS = [
  {
    question: "다른 기관에서 교육을 받았는데 신청 가능할까요?",
    answer:
      "네, 신청할 수 있습니다. 다만 최근 5년 이내 K-디지털 트레이닝(KDT) 수강 이력이 있다면 수료, 하차, 포기 여부와 관계없이 자비 부담금이 발생할 수 있습니다. 고용24의 '나의 정보 → 나의 훈련 이력'에서 이력을 확인한 뒤 상담해 주세요.",
  },
  {
    question: "학교, 직장 등과 병행이 가능한가요?",
    answer:
      "교육은 평일 주 5일, 오전 9시부터 오후 6시까지 풀타임으로 진행되며 온전히 참여할 수 있는 분을 우선 선발합니다. 학교나 직장과 병행하더라도 수강 시간을 확보할 수 있다면 참여할 수 있습니다. 재직 여부에 따라 훈련장려금 지급 대상이 달라질 수 있으니 신청 전에 확인해 주세요.",
  },
  {
    question: "사전 지식이 없는 비전공자도 수업을 따라갈 수 있을까요?",
    answer:
      "지원 요건에 전공 제한은 없습니다. 실시간 현업 교육과 실무진의 1:1 밀착 관리, 3단계 실무 프로젝트로 학습을 이어갑니다. 교육 진도가 빠를 수 있으니 시작 전에 기초 내용을 미리 살펴보면 더 수월하게 따라갈 수 있습니다.",
  },
  {
    question: "개인 일정으로 수업에 빠지게 되면 어떡하나요?",
    answer:
      "결석이 예상되면 운영진에게 미리 알려 주세요. 훈련장려금은 단위기간 출석률 80% 이상일 때 지급되고, 수료에도 80% 이상의 출석이 필요합니다. 불가피한 사유의 출석 인정 여부는 훈련 규정과 증빙 서류에 따라 결정됩니다.",
  },
];

export const FOOTER_LINKS = ["개인정보처리방침", "ESTfamily", "문의메일"];

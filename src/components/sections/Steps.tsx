import { Reveal } from "@/components/motion/Reveal";
import { CropImage, type Crop } from "@/components/ui/CropImage";

type Layer = {
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  crop?: Crop;
  rotate?: number;
  flipY?: boolean;
  float?: boolean;
  delay?: number;
};

const COIN_CROP: Crop = { left: -129.96, top: -9.11, width: 229.96, height: 112.81 };

const GROWTH_ART = {
  width: 664,
  height: 501,
  layers: [
    { src: "/images/step-cap.png", x: 0, y: 0, w: 203.12, h: 164.69, crop: { left: -9.34, top: -10, width: 188.7, height: 155.15 }, float: true },
    { src: "/images/step-arrow.png", x: 363.99, y: 128, w: 300, h: 288, crop: { left: -56.73, top: -8.94, width: 156.73, height: 108.94 } },
    { src: "/images/step-building.png", x: 51, y: 112, w: 386.72, h: 212.7 },
    { src: "/images/step-coin.png", x: 338.22, y: 51.74, w: 80.45, h: 76.03, crop: COIN_CROP, float: true, delay: 0.6 },
    { src: "/images/step-coin.png", x: 140.63, y: 357.2, w: 125.3, h: 118.42, crop: COIN_CROP, rotate: 58.31, float: true, delay: 1.2 },
  ] satisfies Layer[],
};

const PORTFOLIO_ART = {
  width: 610,
  height: 440,
  layers: [
    { src: "/images/step-laptop.png", x: 94.44, y: 158.36, w: 357.06, h: 280.81 },
    { src: "/images/step-chat.png", x: 529.13, y: 193.82, w: 71.71, h: 49.01, rotate: 6.5, float: true, delay: 0.9 },
    { src: "/images/step-check.png", x: 240.97, y: 89.76, w: 113.63, h: 90.94, float: true, delay: 0.4 },
    { src: "/images/step-profile.png", x: 0, y: 16.17, w: 159, h: 144, float: true },
    { src: "/images/step-profile.png", x: 424.39, y: 218.31, w: 179.2, h: 163.12, rotate: -175.59, flipY: true, float: true, delay: 1.3 },
    { src: "/images/step-chat.png", x: 106.05, y: 4.69, w: 86.15, h: 58.88, rotate: 6.5, float: true, delay: 1.7 },
  ] satisfies Layer[],
};

function Illustration({ art, label }: { art: { width: number; height: number; layers: Layer[] }; label: string }) {
  return (
    <div role="img" aria-label={label} className="relative w-[89%] max-w-[664px] md:w-full" style={{ aspectRatio: `${art.width} / ${art.height}` }}>
      {art.layers.map((layer, index) => (
        <div
          key={index}
          className="absolute"
          style={{
            left: `${(layer.x / art.width) * 100}%`,
            top: `${(layer.y / art.height) * 100}%`,
            width: `${(layer.w / art.width) * 100}%`,
            height: `${(layer.h / art.height) * 100}%`,
          }}
        >
          <div
            className={`relative size-full ${layer.float ? "motion-float animate-float" : ""}`}
            style={layer.float ? { animationDelay: `${layer.delay ?? 0}s` } : undefined}
          >
            <div
              className="relative size-full"
              style={{ rotate: layer.rotate ? `${layer.rotate}deg` : undefined, scale: layer.flipY ? "1 -1" : undefined }}
            >
              <CropImage
                src={layer.src}
                alt=""
                sizes="(min-width: 768px) 400px, 60vw"
                crop={layer.crop}
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

type StepCopyProps = {
  step: string;
  label: string;
  titleLines: [string, string];
  lines: [string, string];
  /** 모바일에서도 설명 첫 줄 뒤에서 줄바꿈 (피그마 모바일 시안 기준) */
  breakOnMobile?: boolean;
};

function StepCopy({ step, label, titleLines, lines, breakOnMobile = false }: StepCopyProps) {
  return (
    <div className="flex flex-col items-center gap-3 md:gap-[30px]">
      <div className="flex flex-col items-center gap-3 md:gap-2.5">
        <p className="text-h24 leading-none font-bold">
          <span className="text-yellow">{step}</span> {label}
        </p>
        <h3 className="text-h36 leading-[1.3] font-bold">
          {titleLines[0]}
          <br className="md:hidden" /> {titleLines[1]}
        </h3>
      </div>
      <p className="text-sm leading-[1.6] md:text-base md:leading-normal">
        {lines[0]}
        <br className={breakOnMobile ? undefined : "max-md:hidden"} /> {lines[1]}
      </p>
    </div>
  );
}

export function Steps() {
  return (
    <section id="steps" className="px-4 pt-24 md:px-8 xl:pt-[170px]">
      <Reveal className="text-center">
        <p className="text-h36 leading-[1.3] font-bold text-yellow">압도적 혜택, 실전의 기회</p>
        <h2 className="text-h64 mt-4 md:mt-5 leading-[1.3] font-bold text-snow">
          이스트캠프에서 시작하는
          <br />
          가장 확실한 커리어 점프
        </h2>
      </Reveal>

      <div className="mx-auto mt-14 flex max-w-[820px] flex-col items-center gap-14 md:mt-20 md:gap-20 text-center xl:mt-40 xl:gap-[120px]">
        <Reveal className="flex w-full flex-col items-center gap-6 md:gap-[30px]">
          <Illustration art={GROWTH_ART} label="학사모, 기업 건물, 코인, 상승 화살표 일러스트" />
          <StepCopy
            step="STEP 01"
            label="성장 지원"
            titleLines={["압도적 경제 지원과 기업 인턴십으로", "보장하는 확실한 성장"]}
            breakOnMobile
            lines={[
              "1,300만 원 이상의 전폭적인 지원으로 학습에만 몰입하고,",
              "AI 선도 기업의 직영 교육을 통해 수료 후 실무 현장으로 연결되는 인턴십 기회를 경험해요.",
            ]}
          />
        </Reveal>

        <Reveal className="flex w-full flex-col items-center gap-6 md:gap-[30px]">
          <Illustration art={PORTFOLIO_ART} label="노트북과 프로필, 말풍선, 체크 카드 일러스트" />
          <StepCopy
            step="STEP 02"
            label="실무 역량"
            titleLines={["현업 밀착 코칭으로 완성하는", "실전 중심 독보적 포트폴리오"]}
            lines={[
              "실시간 현업 교육과 실무진의 1:1 밀착 관리를 바탕으로 3단계 실무 프로젝트를 완수하여,",
              "현장에서 즉시 활용 가능한 나만의 차별화된 포트폴리오를 만들어요.",
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { CropImage } from "@/components/ui/CropImage";
import { REQUIREMENTS } from "@/constants/content";

const formatIndex = (index: number) => String(index + 1).padStart(2, "0");

export function Requirements() {
  const [active, setActive] = useState(1);
  const last = REQUIREMENTS.length - 1;

  const trackStyle = {
    // 100vw는 스크롤바까지 포함해 오른쪽 여백이 사라지므로, 섹션 실제 너비(cqw) 기준으로 계산
    // --pad: 다른 섹션과 같은 좌우 여백 (모바일 16 / 태블릿 32 / 데스크톱 20px, 최대 콘텐츠 폭 1280px)
    "--card": "min(calc(100cqw - 2 * var(--pad)), 1280px)",
    "--gap": "clamp(1rem, 3vw, 58px)",
    paddingLeft: "calc(50cqw - var(--card) / 2)",
    transform: `translateX(calc(${-active} * (var(--card) + var(--gap))))`,
  } as CSSProperties;

  return (
    <section id="requirements" aria-roledescription="carousel" aria-label="지원 요건" className="@container relative mt-24 overflow-x-clip [--pad:1rem] md:[--pad:2rem] xl:mt-[344px] xl:[--pad:20px]">
      <Image
        src="/images/est-constellation.png"
        alt=""
        width={460}
        height={181}
        unoptimized
        className="motion-float animate-float absolute -top-[120px] left-[9.6%] hidden w-[24vw] max-w-[460px] rotate-[-9.45deg] xl:block"
      />

      <Reveal className="mx-auto flex max-w-[559px] flex-col items-center gap-4 px-4 md:gap-6 text-center xl:gap-10">
        <p className="text-h24 leading-none font-bold text-yellow">나도 가능할까? 지금 바로 확인해보세요.</p>
        <h2 className="text-h64 leading-none font-bold text-snow">지원 요건 확인하기</h2>
        <div className="flex items-center gap-4 text-xs text-white">
          <span>{active + 1}</span>
          <span className="relative h-px w-16 bg-white/30">
            <span
              className="absolute inset-y-0 left-0 w-full origin-left bg-white transition-transform duration-500"
              style={{ transform: `scaleX(${(active + 1) / REQUIREMENTS.length})` }}
            />
          </span>
          <span>{REQUIREMENTS.length}</span>
          {[
            { label: "이전 요건", disabled: active === 0, next: active - 1, arrow: "←" },
            { label: "다음 요건", disabled: active === last, next: active + 1, arrow: "→" },
          ].map((control) => (
            <button
              key={control.label}
              type="button"
              aria-label={control.label}
              disabled={control.disabled}
              onClick={() => setActive(control.next)}
              className="flex size-9 items-center justify-center text-base transition-opacity hover:text-yellow disabled:opacity-30"
            >
              {control.arrow}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-8 md:mt-12 xl:mt-[75px]">
        <div className="flex w-max gap-(--gap) transition-transform duration-500 ease-out motion-reduce:transition-none" style={trackStyle}>
          {REQUIREMENTS.map((item, index) => (
            <article
              key={item.title}
              aria-hidden={index !== active}
              aria-label={`${index + 1} / ${REQUIREMENTS.length}`}
              className="bg-req-card flex w-(--card) items-center justify-between gap-5 rounded-[30px] border border-white/30 px-5 py-8 backdrop-blur-sm max-md:flex-col-reverse md:px-[calc(var(--card)*0.086)] md:py-[82px]"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-6 self-stretch md:min-h-[310px] md:justify-between">
                <h3 className="text-h36 leading-[1.25] font-bold text-snow [text-shadow:0_4px_4px_rgb(0_0_0/0.25)]">{item.title}</h3>
                <div className="text-sm leading-[1.6] text-snow md:text-h24 md:leading-normal">
                  {item.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <div className="flex gap-3 md:gap-[25px]">
                  {REQUIREMENTS.map((_, dot) => (
                    <button
                      key={dot}
                      type="button"
                      tabIndex={index === active ? 0 : -1}
                      aria-label={`${dot + 1}번 요건 보기`}
                      aria-current={dot === index}
                      onClick={() => setActive(dot)}
                      className={`flex size-11 items-center justify-center rounded-full border border-white text-base font-bold tracking-normal transition-colors duration-200 md:size-[50px] md:text-xl ${
                        dot === index ? "bg-snow text-[#0f0f0f]" : "text-snow hover:bg-white/15"
                      }`}
                    >
                      {formatIndex(dot)}
                    </button>
                  ))}
                </div>
              </div>
              <CropImage
                src={item.image}
                alt={item.imageAlt}
                sizes="300px"
                crop={item.crop}
                imageClassName={item.crop ? "object-fill" : "object-contain"}
                className="relative h-[121px] w-[220px] shrink-0 self-start md:h-[252px] md:w-[300px] md:self-auto"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

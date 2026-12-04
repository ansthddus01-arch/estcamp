import { Reveal } from "@/components/motion/Reveal";
import { CropImage } from "@/components/ui/CropImage";
import { BENEFIT_ROWS } from "@/constants/content";

export function Benefits() {
  return (
    <section id="benefits" className="mx-auto mt-24 max-w-[1320px] px-4 md:px-8 xl:mt-[260px] xl:px-5">
      <Reveal className="text-center">
        <h2 className="text-h48 leading-[1.3] font-bold text-white">실무 경험부터 취업 준비까지,
          <br className="md:hidden" /> 성장의 과정을 함께합니다.
        </h2>
        <p className="mt-5 text-sm leading-[1.4] md:mt-6 text-mist md:text-h24 md:leading-[1.3] xl:mt-[42px]">
          프론트엔드 개발에 필요한 핵심 역량을 실습과 프로젝트로 익히고
          <br className="max-md:hidden" /> 취업 준비에 필요한 포트폴리오와 실전 경험까지 지원합니다.
        </p>
      </Reveal>

      <div className="mt-10 flex flex-col gap-4 md:mt-12 md:gap-5 xl:mt-[72px]">
        {BENEFIT_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className={`flex flex-wrap justify-center gap-4 md:gap-5 ${rowIndex === 0 ? "min-[1400px]:justify-between" : "min-[1400px]:gap-16"}`}>
            {row.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 0.1} className="w-full max-w-[430px] sm:w-auto">
                <article className="flex items-center justify-center gap-4 rounded-[100px] bg-surface px-6 py-9 transition-transform duration-200 hover:-translate-y-1 motion-reduce:transform-none xl:gap-5 xl:rounded-[300px] xl:px-10 xl:py-[60px]">
                  <CropImage
                    src={benefit.icon}
                    alt=""
                    sizes="160px"
                    crop={benefit.crop}
                    imageClassName={benefit.iconFit}
                    className={`relative shrink-0 ${benefit.iconClassName ?? "h-14 w-20 md:h-[70px] md:w-[100px]"}`}
                  />
                  <div className="flex w-[226px] flex-col items-start gap-3 md:gap-[15px] xl:w-[189px]">
                    <h3 className="text-h24 rounded-full bg-black px-4 py-2 leading-none xl:px-5 xl:py-[13px] font-bold whitespace-nowrap text-cream">{benefit.title}</h3>
                    <p className="text-sm leading-[1.5] text-slate md:text-base md:leading-normal">{benefit.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

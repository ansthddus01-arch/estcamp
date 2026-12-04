import { Reveal } from "@/components/motion/Reveal";
import { PillLink } from "@/components/ui/PillLink";

export function Cta() {
  return (
    <section id="apply" className="mt-24 px-4 text-center xl:mt-[180px]">
      <Reveal className="flex flex-col items-center gap-5 md:gap-10 xl:gap-[60px]">
        <div className="flex flex-col gap-5">
          <h2 className="text-h40 leading-[1.25] font-bold text-snow">시작은 이스트 캠프에서,
            <br className="md:hidden" /> 결과는 취업입니다
          </h2>
          <p className="text-base leading-[1.5] text-snow md:text-h24">지금 바로 신청하고 당신의 가능성을
            <br className="md:hidden" /> 현실로 만들어보세요
          </p>
        </div>
        <PillLink href="#requirements" variant="yellow">지원하기</PillLink>
      </Reveal>
    </section>
  );
}

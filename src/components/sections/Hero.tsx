import Image from "next/image";
import { CropImage } from "@/components/ui/CropImage";

const GLOWS = [
  { src: "/images/hero-glow-1.svg", left: "27.5%", top: "-105.6%", width: "161.4%", height: "259.3%" },
  { src: "/images/hero-glow-2.svg", left: "52.7%", top: "-88%", width: "126.5%", height: "213.8%" },
  { src: "/images/hero-glow-3.svg", left: "54.4%", top: "-57.4%", width: "98.8%", height: "152.5%" },
];

export function Hero() {
  return (
    <section id="top" className="bg-hero relative isolate overflow-hidden px-4 pt-24 pb-10 md:px-8 xl:px-[3.125%] xl:pt-[170px] xl:pb-[54px]">
      <div aria-hidden className="absolute inset-0 -z-10">
        {GLOWS.map(({ src, ...position }) => (
          <div key={src} className="absolute" style={position}>
            <Image src={src} alt="" fill sizes="160vw" />
          </div>
        ))}
        <div className="absolute inset-0 bg-ink/80" />
      </div>

      <h1 className="text-h96 leading-none font-bold tracking-normal whitespace-nowrap text-snow uppercase">
        <span className="motion-enter animate-slide-in-down block [animation-delay:0.3s]">Start with code</span>
        <span className="motion-enter animate-slide-in-down mt-2.5 flex items-center gap-[0.45em] [animation-delay:0.5s]">
          to real-world
          <Image src="/images/hero-slash.svg" alt="" width={47} height={69} className="h-[0.71em] w-auto" />
        </span>
      </h1>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1150fr_623fr] xl:mt-[60px]">
        <article className="relative aspect-[358/300] overflow-hidden sm:aspect-[1150/648]">
          <CropImage
            src="/images/hero-art-base.png"
            alt=""
            sizes="(min-width: 1024px) 60vw, 100vw"
            crop={{ left: -24.44, top: -19.61, width: 154.64, height: 154.45 }}
            className="absolute inset-0"
          />
          <CropImage
            src="/images/hero-art.png"
            alt="보라색 빛을 내는 AI 반도체 회로 일러스트"
            sizes="(min-width: 1024px) 60vw, 100vw"
            priority
            crop={{ left: -3.38, top: 0, width: 112.53, height: 111.92 }}
            className="absolute inset-0"
          />
          <div className="relative flex h-full flex-col justify-between p-5 sm:px-[6.1%] sm:py-[4.9%]">
            <div>
              <p className="text-h24 leading-none font-bold text-purple">부트캠프</p>
              <h2 className="text-h62 mt-2.5 leading-[1.3] font-bold text-white">
                프론트엔드 개발자
                <br />
                부트캠프 00기 모집중
              </h2>
            </div>
            <div className="w-[105px]">
              <p className="flex items-center gap-1 text-2xl leading-none font-black text-white">
                01
                <span aria-hidden className="flex h-[17px] w-[5px] items-center justify-center">
                  <Image src="/images/pagination-slash.svg" alt="" width={18} height={3} className="max-w-none rotate-[106.39deg]" />
                </span>
                <span className="text-indigo">04</span>
              </p>
              <Image src="/images/pagination-arrow.svg" alt="" width={108} height={18} className="mt-1" />
            </div>
          </div>
        </article>

        <div className="grid gap-4">
          <div className="relative mt-24 min-h-56 lg:mt-0">
            <a href="#apply" className="group absolute inset-0 flex flex-col items-end justify-end overflow-hidden bg-black px-6 py-8 xl:px-9 xl:py-12">
              <span className="flex flex-col gap-3 xl:gap-5">
                <span className="text-h24 flex items-center leading-none font-bold tracking-normal text-white uppercase">
                  Now recruiting
                  <Image src="/images/arrow-outward-28.svg" alt="" width={28} height={28} className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
                <span className="text-sm leading-[1.25] tracking-normal text-[#dbdbdb] md:text-h20">
                  실무 프로젝트로 시작하는
                  <br />
                  개발자 커리어
                </span>
              </span>
            </a>
            <div className="pointer-events-none absolute -top-24 -left-[4%] aspect-[546/494] w-[66%] lg:top-[-57%] lg:-left-[7.4%] lg:w-[87.6%]">
              <div className="motion-float animate-float relative size-full">
                <CropImage
                  src="/images/mascot.png"
                  alt="확성기를 든 이스트캠프 마스코트"
                  sizes="(min-width: 1024px) 30vw, 66vw"
                  priority
                  crop={{ left: -16.44, top: -7.6, width: 137.81, height: 122.12 }}
                  className="absolute inset-0 -scale-x-100"
                />
              </div>
            </div>
          </div>

          <a href="#steps" className="group relative flex min-h-56 flex-col justify-between overflow-hidden bg-plum p-6 xl:p-10">
            <span>
              <span className="text-h26 flex items-center gap-1.5 leading-none font-bold tracking-normal text-white uppercase">
                About
                <Image src="/images/arrow-outward-30.svg" alt="" width={30} height={30} className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
              <span className="mt-4 block text-base leading-[1.25] md:text-h20 tracking-normal text-white xl:mt-5">
                실무처럼 협업하고
                <br />
                프로젝트로 결과를 남깁니다
              </span>
            </span>
            <Image src="/images/logo.png" alt="" width={320} height={97} className="ml-auto h-auto w-[52%] max-w-80" />
          </a>
        </div>
      </div>
    </section>
  );
}

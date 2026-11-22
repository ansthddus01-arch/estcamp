import Image from "next/image";
import { CourseSlider } from "@/components/motion/CourseSlider";
import { Reveal } from "@/components/motion/Reveal";

export function Curriculum() {
  return (
    <section id="curriculum" className="relative mt-24 xl:mt-[224px]">
      <div className="relative mx-auto max-w-[1320px] px-4 md:px-8 xl:px-5">
        <Image
          src="/images/est-constellation.png"
          alt=""
          width={460}
          height={181}
          unoptimized
          className="motion-float animate-float absolute -top-16 right-5 hidden w-[24vw] max-w-[460px] xl:block"
        />

        <Reveal className="relative z-10">
          <p className="font-display text-h120 leading-[1.25] font-extrabold tracking-normal text-yellow uppercase">
            Dream it.
            <br />
            Build it.
            <br />
            Become more.
          </p>
        </Reveal>
      </div>

      <CourseSlider />
    </section>
  );
}

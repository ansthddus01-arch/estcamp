"use client";

import { AnimatePresence, m } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { CropImage } from "@/components/ui/CropImage";
import { FAQ_ITEMS } from "@/constants/content";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="mx-auto mt-24 max-w-[1320px] px-4 pb-24 md:px-8 xl:mt-[243px] xl:px-5 xl:pb-[120px]">
      <Reveal className="flex flex-col items-center gap-8 xl:gap-10">
        <CropImage
          src="/images/qna.png"
          alt=""
          sizes="240px"
          crop={{ left: -60.37, top: -20.38, width: 220.51, height: 140.92 }}
          className="motion-float animate-float relative h-20 w-[92px]"
        />
        <h2 className="text-h40 leading-[1.25] font-bold text-snow">자주 묻는 질문</h2>
      </Reveal>

      <div className="mt-8 xl:mt-10">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `${baseId}-panel-${index}`;
          return (
            <div key={item.question} className={`overflow-hidden rounded-[10px] border ${isOpen ? "border-[#595959] bg-surface-raised" : "border-surface-raised bg-surface"}`}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className={`flex min-h-20 w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-snow transition-colors duration-200 hover:bg-white/5 md:px-10 ${
                    isOpen ? "text-h24 bg-ink" : "text-h20"
                  }`}
                >
                  <span className="flex gap-5 md:gap-[47px]">
                    <span className="shrink-0">Q.</span>
                    <span>{item.question}</span>
                  </span>
                  <svg aria-hidden viewBox="0 0 10 5" className={`w-2.5 shrink-0 fill-line transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
                    <path d="M0 0h10L5 5z" />
                  </svg>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    id={panelId}
                    role="region"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <div className="flex items-center gap-5 px-5 py-6 md:gap-11 md:px-10">
                      <span className="text-h24 leading-[1.25] font-bold">A.</span>
                      <p className="text-lg leading-normal">{item.answer}</p>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

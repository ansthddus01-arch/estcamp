"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { CropImage } from "@/components/ui/CropImage";
import { PillLink } from "@/components/ui/PillLink";
import { COURSES } from "@/constants/content";

const DRAG_START_PX = 5;
const PAGE_THRESHOLD = 0.12;
const SETTLE_FALLBACK_MS = 700;
const lastIndex = COURSES.length - 1;

const formatIndex = (index: number) => String(index + 1).padStart(2, "0");
const clampIndex = (index: number) => Math.min(lastIndex, Math.max(0, index));

type DragState = { pointerId: number; startX: number; startLeft: number; moved: boolean };

export function CourseSlider() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const cancelSettleRef = useRef<(() => void) | null>(null);
  const [active, setActive] = useState(0);

  const settleTo = (index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    cancelSettleRef.current?.();
    scroller.style.scrollSnapType = "none";

    const finish = () => {
      cancelSettleRef.current?.();
      scroller.style.scrollSnapType = "";
    };
    const timer = window.setTimeout(finish, SETTLE_FALLBACK_MS);
    scroller.addEventListener("scrollend", finish, { once: true });
    cancelSettleRef.current = () => {
      window.clearTimeout(timer);
      scroller.removeEventListener("scrollend", finish);
      cancelSettleRef.current = null;
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({ left: index * scroller.clientWidth, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const scroller = scrollerRef.current;
    if (!scroller || event.pointerType !== "mouse" || event.button !== 0) return;
    cancelSettleRef.current?.();
    suppressClickRef.current = false;
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startLeft: scroller.scrollLeft, moved: false };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const scroller = scrollerRef.current;
    const drag = dragRef.current;
    if (!scroller || !drag || drag.pointerId !== event.pointerId) return;

    const delta = event.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(delta) < DRAG_START_PX) return;
      drag.moved = true;
      scroller.setPointerCapture(event.pointerId);
      scroller.style.scrollSnapType = "none";
    }
    scroller.scrollLeft = drag.startLeft - delta;
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const scroller = scrollerRef.current;
    const drag = dragRef.current;
    if (!scroller || !drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (!drag.moved) return;

    suppressClickRef.current = true;
    const delta = event.clientX - drag.startX;
    const startIndex = Math.round(drag.startLeft / scroller.clientWidth);
    const changesPage = Math.abs(delta) > scroller.clientWidth * PAGE_THRESHOLD;
    settleTo(clampIndex(changesPage ? startIndex + (delta < 0 ? 1 : -1) : startIndex));
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const handleScroll = () => {
    const scroller = scrollerRef.current;
    if (scroller) setActive(clampIndex(Math.round(scroller.scrollLeft / scroller.clientWidth)));
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label="교육과정" className="relative mt-24 xl:-mt-[93px]">
      <div
        ref={scrollerRef}
        tabIndex={0}
        aria-label="교육과정 목록, 마우스로 끌거나 좌우로 스크롤"
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className="flex w-full cursor-grab snap-x snap-mandatory overflow-x-auto select-none [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
      >
        {COURSES.map((course, index) => (
          <article key={course.label} aria-label={`${index + 1} / ${COURSES.length}`} className="w-full shrink-0 snap-start">
            <div className="mx-auto flex max-w-[1320px] flex-col gap-7 px-4 md:gap-10 md:px-8 xl:flex-row xl:items-center xl:gap-[93px] xl:px-5">
              <div className="relative aspect-[873/576] w-full xl:w-[68.2%] xl:shrink-0">
                <CropImage
                  src={course.image}
                  alt={course.imageAlt}
                  sizes="(min-width: 1280px) 873px, 100vw"
                  crop={course.crop}
                  imageClassName={course.crop ? "object-fill" : "object-contain"}
                  className="absolute inset-0"
                />
              </div>

              <div className="relative z-10 flex flex-col gap-4 md:gap-10 xl:min-w-0 xl:flex-1 xl:gap-[72px]">
                <p className="flex items-end uppercase">
                  <span className="text-h40 leading-none text-snow">{formatIndex(index)}</span>
                  <span aria-hidden className="flex size-[18px] items-center justify-center">
                    <Image src="/images/frontend-divider.svg" alt="" width={25} height={2} className="max-w-none rotate-[134.39deg]" />
                  </span>
                  <span className="translate-y-1.5 text-base leading-none text-fog md:text-h20">{course.label}</span>
                </p>
                <div className="flex flex-col items-start gap-7 md:gap-8 xl:gap-[60px]">
                  <div className="flex flex-col gap-4 xl:gap-[26px]">
                    <h2 className="text-h40 leading-[1.25] font-bold whitespace-nowrap text-snow">
                      {course.titleLines[0]}
                      <br />
                      {course.titleLines[1]}
                    </h2>
                    <p className="text-sm leading-[1.25] text-haze md:text-h20">
                      {course.descriptionLines[0]}
                      <br />
                      {course.descriptionLines[1]}
                    </p>
                  </div>
                  <PillLink href="#requirements" size="lg">교육과정 보러가기</PillLink>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {COURSES.map((course, index) => (
          <button
            key={course.label}
            type="button"
            aria-label={`${course.label} 과정 보기`}
            aria-current={index === active}
            onClick={() => settleTo(index)}
            className="flex h-11 w-12 items-center"
          >
            <span className={`h-1 w-full rounded-full transition-colors duration-300 ${index === active ? "bg-yellow" : "bg-white/30"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

import Image from "next/image";
import type { CSSProperties } from "react";
import { SPACE_DOTS, SPACE_FRAME, SPACE_METEORS, SPACE_SPARKLES } from "@/constants/space";

const DOT_FIELDS = [
  { src: "/images/dots-a.svg", width: 511, height: 524, x: 566, y: 959 },
  { src: "/images/dots-b.svg", width: 756, height: 409, x: 592, y: 4595 },
];

const left = (value: number) => `${(value / SPACE_FRAME.width) * 100}%`;
const top = (value: number) => `${(value / SPACE_FRAME.height) * 100}%`;
const fluidWidth = (value: number) => `max(${left(value)}, ${Math.round(value * 0.45)}px)`;

/* Index-based timing keeps server and client markup identical. */
const meteorTiming = (index: number) => ({
  animationDuration: `${5 + ((index * 37) % 30) / 10}s`,
  animationDelay: `${-((index * 53) % 70) / 10}s`,
});

const sparkleTiming = (index: number) => ({
  animationDuration: `${2.4 + ((index * 29) % 20) / 10}s`,
  animationDelay: `${-((index * 41) % 30) / 10}s`,
});

const dotTiming = (index: number) => ({
  animationDuration: `${3 + ((index * 17) % 30) / 10}s`,
  animationDelay: `${-((index * 23) % 40) / 10}s`,
});

export function SpaceBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      {DOT_FIELDS.map((field) => (
        <Image
          key={field.src}
          src={field.src}
          alt=""
          width={field.width}
          height={field.height}
          className="absolute max-md:hidden"
          style={{ left: left(field.x), top: top(field.y), width: left(field.width), height: "auto" }}
        />
      ))}

      {SPACE_DOTS.map((dot, index) => {
        const isTwinkling = index % 4 === 0;
        return (
          <span
            key={`${dot.x}-${dot.y}`}
            className={`absolute rounded-full ${index % 3 === 0 ? "" : "max-md:hidden"} ${isTwinkling ? "motion-star animate-dot-twinkle" : ""}`}
            style={
              {
                left: left(dot.x),
                top: top(dot.y),
                width: dot.size,
                height: dot.size,
                backgroundColor: dot.color,
                opacity: dot.opacity,
                "--dot-opacity": dot.opacity,
                ...(isTwinkling ? dotTiming(index) : {}),
              } as CSSProperties
            }
          />
        );
      })}

      {SPACE_METEORS.map((meteor, index) => (
        <span
          key={`${meteor.x}-${meteor.y}`}
          className={`motion-meteor animate-meteor-shoot absolute block will-change-transform ${index % 2 === 0 ? "" : "max-md:hidden"}`}
          style={
            {
              left: left(meteor.x),
              top: top(meteor.y),
              width: fluidWidth(meteor.w),
              "--meteor-x": `calc(${meteor.dir} * clamp(60px, 7.3vw, 140px))`,
              "--meteor-y": "clamp(60px, 7.3vw, 140px)",
              ...meteorTiming(index),
            } as CSSProperties
          }
        >
          <Image
            src={meteor.src}
            alt=""
            width={Math.round(meteor.w)}
            height={Math.round(meteor.h)}
            className="block h-auto w-full"
            style={meteor.flip ? { scale: "-1 1" } : undefined}
          />
        </span>
      ))}

      {SPACE_SPARKLES.map((sparkle, index) => (
        <Image
          key={`${sparkle.x}-${sparkle.y}`}
          src="/images/Star%2010.svg"
          alt=""
          width={Math.round(sparkle.size)}
          height={Math.round(sparkle.size)}
          className="motion-sparkle animate-sparkle absolute"
          style={{ left: left(sparkle.x), top: top(sparkle.y), width: fluidWidth(sparkle.size), height: "auto", ...sparkleTiming(index) }}
        />
      ))}
    </div>
  );
}

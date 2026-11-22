"use client";

import Image from "next/image";
import { useState } from "react";
import { PillLink } from "@/components/ui/PillLink";
import { NAV_ITEMS } from "@/constants/content";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-black/40 backdrop-blur-[40px]">
      <div className="flex h-16 items-center justify-between px-4 md:px-8 xl:h-20 xl:px-[70px]">
        <a href="#top" aria-label="EST CAMP 홈" className="shrink-0">
          <Image src="/images/logo.png" alt="EST CAMP" width={198} height={60} priority className="h-10 w-auto xl:h-[60px]" />
        </a>

        <nav aria-label="주요 메뉴" className="absolute left-1/2 hidden w-[min(772px,48vw)] -translate-x-1/2 justify-between lg:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="text-h20 font-bold whitespace-nowrap text-white transition-colors duration-200 hover:text-yellow">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <PillLink href="#apply" className="max-sm:hidden">지원하기</PillLink>
          <button
            type="button"
            aria-label={isOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
            className="flex size-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className={`h-0.5 w-6 bg-white transition-transform duration-200 ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition-opacity duration-200 ${isOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition-transform duration-200 ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="모바일 메뉴" hidden={!isOpen} className="border-t border-white/10 px-4 pb-5 lg:hidden">
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="block py-3 text-lg font-bold text-white">
            {item.label}
          </a>
        ))}
        <PillLink href="#apply" className="mt-2 sm:hidden">지원하기</PillLink>
      </nav>
    </header>
  );
}

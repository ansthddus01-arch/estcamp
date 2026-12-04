import { Fragment } from "react";
import { CropImage } from "@/components/ui/CropImage";
import { FOOTER_LINKS } from "@/constants/content";

export function Footer() {
  return (
    <footer className="bg-black px-4 pt-12 pb-14 md:px-8 md:py-[60px]">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex items-end justify-between border-b border-snow/40 pb-3">
          <CropImage
            src="/images/footer-logo.png"
            alt="EST CAMP"
            sizes="200px"
            crop={{ left: -4.84, top: -78.38, width: 109.31, height: 245.95 }}
            className="relative h-[27px] w-[200px]"
          />
          <div className="flex gap-4 text-snow">
            <a href="#" aria-label="카카오톡" className="transition-colors hover:text-yellow">
              <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current">
                <path d="M12 3C6.5 3 2 6.5 2 10.8c0 2.8 1.9 5.3 4.7 6.6l-1 3.6c-.1.3.3.6.6.4l4.3-2.8c.5.1 1 .1 1.4.1 5.5 0 10-3.5 10-7.9S17.5 3 12 3z" />
              </svg>
            </a>
            <a href="#" aria-label="인스타그램" className="transition-colors hover:text-yellow">
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-5 md:mt-6 md:flex-row md:items-center md:justify-between">
          <address className="flex flex-col gap-1.5 text-xs leading-none md:gap-2 text-snow not-italic">
            <p>서울시 서초구 반포대로 3, 이스트빌딩</p>
            <p>문의처 : 010-5084-4620 (평일 오전 10시~오후 5시)</p>
            <p>© 2026 ESTfamily All Rights Reserved.</p>
          </address>
          <nav aria-label="푸터 메뉴" className="flex flex-wrap items-center gap-4 text-xs leading-normal text-snow uppercase md:text-base">
            {FOOTER_LINKS.map((link, index) => (
              <Fragment key={link}>
                {index > 0 && <span aria-hidden>|</span>}
                <a href="#" className="transition-colors hover:text-yellow">{link}</a>
              </Fragment>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

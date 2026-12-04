import Image from "next/image";
import type { ReactNode } from "react";

type PillLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "purple" | "yellow";
  size?: "md" | "lg";
  className?: string;
};

export function PillLink({ href, children, variant = "purple", size = "md", className = "" }: PillLinkProps) {
  const isYellow = variant === "yellow";
  const iconSize = size === "lg" ? 32 : 20;
  const icon = isYellow ? "/images/chevron-dark-20.svg" : `/images/chevron-white-${iconSize}.svg`;

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full py-3.5 pr-5 pl-6 font-bold whitespace-nowrap transition duration-200 ease-in-out hover:-translate-y-0.5 hover:brightness-110 motion-reduce:transform-none xl:py-4 xl:pr-5 xl:pl-7 ${
        size === "lg" ? "text-h24" : "text-h20"
      } ${isYellow ? "bg-yellow text-ink" : "bg-purple text-white"} ${className}`}
    >
      {children}
      <Image src={icon} alt="" width={iconSize} height={iconSize} className="size-5 xl:size-auto" />
    </a>
  );
}

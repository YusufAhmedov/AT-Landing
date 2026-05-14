"use client";

import React, { useState, useRef, useLayoutEffect } from "react";
import Link from "next/link";

export type NavItem = {
  id: string | number;
  icon: React.ReactElement;
  label?: string;
  href?: string;
  onClick?: () => void;
};

type LimelightNavProps = {
  items?: NavItem[];
  defaultActiveIndex?: number;
  onTabChange?: (index: number) => void;
  className?: string;
  limelightClassName?: string;
  iconContainerClassName?: string;
  iconClassName?: string;
};

export const LimelightNav = ({
  items = [],
  defaultActiveIndex = 0,
  onTabChange,
  className,
  limelightClassName,
  iconContainerClassName,
  iconClassName,
}: LimelightNavProps) => {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
  const [isReady, setIsReady] = useState(false);
  const navItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const limelightRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (items.length === 0) return;
    const limelight = limelightRef.current;
    const activeItem = navItemRefs.current[activeIndex];
    if (limelight && activeItem) {
      const newLeft =
        activeItem.offsetLeft +
        activeItem.offsetWidth / 2 -
        limelight.offsetWidth / 2;
      limelight.style.left = `${newLeft}px`;
      if (!isReady) setTimeout(() => setIsReady(true), 50);
    }
  }, [activeIndex, isReady, items]);

  if (items.length === 0) return null;

  const handleItemClick = (index: number, itemOnClick?: () => void) => {
    setActiveIndex(index);
    onTabChange?.(index);
    itemOnClick?.();
  };

  return (
    <nav
      className={`relative inline-flex items-center h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 px-2 shadow-xl ${className ?? ""}`}
    >
      {items.map(({ id, icon, label, href, onClick }, index) => {
        const itemClass = `relative z-20 flex h-full cursor-pointer items-center justify-center gap-2 px-4 ${iconContainerClassName ?? ""}`;
        const setRef = (el: HTMLAnchorElement | null) => { navItemRefs.current[index] = el; };
        const handleClick = () => handleItemClick(index, onClick);
        const content = (
          <>
            <span className={`w-5 h-5 transition-all duration-200 flex items-center justify-center ${activeIndex === index ? "opacity-100 text-white" : "opacity-40 text-white"} ${iconClassName ?? ""}`}>
              {icon}
            </span>
            {label && (
              <span className={`text-xs font-semibold transition-all duration-200 hidden sm:block ${activeIndex === index ? "text-white opacity-100" : "text-white opacity-40"}`}>
                {label}
              </span>
            )}
          </>
        );
        return href ? (
          <Link key={id} href={href} ref={setRef} className={itemClass} onClick={handleClick} aria-label={label}>
            {content}
          </Link>
        ) : (
          <a key={id} ref={setRef} className={itemClass} onClick={handleClick} aria-label={label}>
            {content}
          </a>
        );
      })}

      <div
        ref={limelightRef}
        className={`absolute top-0 z-10 w-12 h-[4px] rounded-full bg-white shadow-[0_40px_15px_rgba(255,255,255,0.3)] ${
          isReady ? "transition-[left] duration-300 ease-in-out" : ""
        } ${limelightClassName ?? ""}`}
        style={{ left: "-999px" }}
      >
        <div className="absolute left-[-30%] top-[4px] w-[160%] h-12 [clip-path:polygon(5%_100%,25%_0,75%_0,95%_100%)] bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
      </div>
    </nav>
  );
};

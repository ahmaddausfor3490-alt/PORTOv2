"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { TimelineItem } from "@/data/site";

export default function Timeline({
  heading,
  items,
}: {
  heading: string;
  items: TimelineItem[];
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    // Garis terisi mengikuti scroll, lalu tiap riwayat menyala saat tercapai.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const rows = gsap.utils.toArray<HTMLElement>("li", root.current);
      for (const row of rows) {
        row.dataset.lit = "false";
        ScrollTrigger.create({
          trigger: row,
          start: "top 80%",
          onToggle: ({ progress, isActive }) => {
            row.dataset.lit = String(isActive || progress === 1);
          },
        });
        const line = row.querySelector("[data-line]");
        if (!line) continue;
        gsap.from(line, {
          scaleY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: row,
            start: "top 78%",
            end: "bottom 78%",
            scrub: 0.4,
          },
        });
      }
      return () => rows.forEach((row) => delete row.dataset.lit);
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="min-w-0">
      <h3 className="text-2xl font-extrabold tracking-tight">{heading}</h3>
      <ol className="mt-8">
        {items.map((item, index) => (
          <li
            key={`${item.place}-${item.title}`}
            className="group relative flex gap-5 pb-12 last:pb-0"
          >
            {index < items.length - 1 && (
              <span
                aria-hidden
                className="absolute bottom-0 left-[1.1875rem] top-10 w-0.5 bg-white/12"
              >
                <span
                  data-line
                  className="block h-full origin-top bg-white/70"
                />
              </span>
            )}
            <span
              aria-hidden
              className="grid size-10 shrink-0 place-items-center rounded-full bg-white font-bold text-night transition-colors duration-500 group-data-[lit=false]:bg-[#1a2238] group-data-[lit=false]:text-slate-300"
            >
              {index + 1}
            </span>

            <div className="min-w-0 flex-1 transition-opacity duration-500 group-data-[lit=false]:opacity-55">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="grid size-10 shrink-0 place-items-center">
                  <Image
                    src={item.logo.src}
                    alt=""
                    width={item.logo.width}
                    height={item.logo.height}
                    unoptimized
                    className="max-h-10 w-auto max-w-10"
                  />
                </span>
                <p className="min-w-32 flex-1 font-semibold leading-snug">
                  {item.place}
                </p>
                {item.period && (
                  <p className="shrink-0 whitespace-nowrap rounded-full bg-white/10 px-3 py-1 text-[13px] font-medium tabular-nums text-slate-200">
                    {item.period}
                  </p>
                )}
              </div>

              <div className="mt-4 flex items-start gap-3">
                {item.extraLogo && (
                  <span className="grid size-10 shrink-0 place-items-center">
                    <Image
                      src={item.extraLogo.src}
                      alt={item.extraLogo.alt}
                      width={item.extraLogo.width}
                      height={item.extraLogo.height}
                      unoptimized
                      className="max-h-10 w-auto max-w-10"
                    />
                  </span>
                )}
                <div>
                  <h4 className="text-balance text-lg font-bold leading-snug">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-[15px] text-slate-400">
                    {item.detail}
                  </p>
                  {item.tag && (
                    <p className="mt-3 w-fit rounded-md bg-brand/25 px-2.5 py-1 text-[13px] font-semibold text-blue-200">
                      {item.tag}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { showcase } from "@/data/site";

const photos = showcase.pictures;

// Jarak dari tengah layar (x dalam % lebar kartu, y dalam svh) dan kemiringan; foto ke-10 dst. mengulang dari awal.
const spots = [
  { x: -95, y: -14, rotation: -5 },
  { x: 100, y: 9, rotation: 4 },
  { x: -25, y: 30, rotation: 6 },
  { x: 40, y: -34, rotation: -7 },
  { x: -150, y: 20, rotation: 9 },
  { x: 160, y: -20, rotation: 3 },
  { x: -70, y: -38, rotation: 5 },
  { x: 80, y: 33, rotation: -8 },
  { x: -10, y: -4, rotation: -3 },
];

/** Foto berserakan yang datang dari kejauhan lalu melewati layar saat digulir. */
export default function Gallery() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
      gsap.utils.toArray<HTMLElement>("[data-photo]").forEach((photo, i) => {
        const { x, y, rotation } = spots[i % spots.length];
        gsap.set(photo, { xPercent: x - 50, yPercent: -50, y: `${y}svh`, rotation });
        timeline
          .fromTo(photo, { z: -1700 }, { z: 500, duration: 11 }, i)
          .fromTo(photo, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, i)
          .to(photo, { autoAlpha: 0, duration: 1.5 }, i + 9.5);
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id="gallery"
      className="relative bg-zinc-50 motion-safe:h-(--length)"
      style={{ "--length": `${130 + photos.length * 10}vh` } as React.CSSProperties}
    >
      <h3 className="sr-only">Galeri foto</h3>
      <div className="motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:overflow-hidden motion-safe:perspective-[1200px]">
        <ul className="motion-reduce:flex motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-6 motion-reduce:px-5 motion-reduce:py-24 motion-safe:absolute motion-safe:inset-0 motion-safe:transform-3d">
          {photos.map((photo) => (
            <li
              key={photo.src}
              data-photo
              className={`relative ${photo.wide ? "aspect-3/2 w-[clamp(16rem,26vw,30rem)]" : "aspect-4/5 w-[clamp(11rem,17vw,20rem)]"} overflow-hidden rounded-2xl bg-zinc-200 shadow-xl shadow-slate-900/15 motion-safe:invisible motion-safe:absolute motion-safe:left-1/2 motion-safe:top-1/2`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                // Lebih besar dari kartunya karena foto membesar 1,7 kali saat mendekat.
                sizes={photo.wide ? "(min-width: 1024px) 45vw, 28rem" : "(min-width: 1024px) 30vw, 19rem"}
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

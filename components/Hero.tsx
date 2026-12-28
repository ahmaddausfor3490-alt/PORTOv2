"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/data/site";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        })
        // 1. Kamera menembus bingkai hutan
        .to("[data-layer=forest]", { scale: 4.2, duration: 5, ease: "power2.in" }, 0)
        .to("[data-layer=forest]", { autoAlpha: 0, duration: 2 }, 3)
        // 2. Judul muncul di belakang sosok orang
        .fromTo(
          "[data-layer=title]",
          { opacity: 0, scale: 0.92, y: 40 },
          { opacity: 1, scale: 1, y: 0, duration: 2.4, ease: "power2.out" },
          3.6,
        )
        .to("[data-layer=shade]", { opacity: 0.35, duration: 2.4 }, 3.6)
        // 3. Tiap lapisan bergerak dengan kecepatan berbeda (parallax)
        .to("[data-layer=mountain]", { scale: 1.08, duration: 10 }, 0)
        .to("[data-layer=ground]", { yPercent: -10, duration: 5 }, 5)
        .to("[data-layer=person]", { scale: 1.1, yPercent: -9, duration: 5 }, 5);
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id="home"
      className="relative h-[260vh] motion-reduce:h-svh"
    >
      <div className="sticky top-0 h-svh overflow-hidden bg-night">
        <div
          data-layer="mountain"
          className="absolute inset-x-0 top-0 h-[78%] origin-bottom"
        >
          {/* Gunung fiktif, diolah dari foto CC0: commons.wikimedia.org/wiki/File:Rainier20200906.jpg */}
          <Image
            src="/hero/peak-hd.webp"
            alt=""
            fill
            sizes="(max-aspect-ratio: 8/5) 160vh, 100vw"
            loading="eager"
            className="object-cover object-[50%_100%]"
          />
        </div>

        {/* Meredupkan latar saat judul muncul supaya teks putih tetap terbaca */}
        <div
          data-layer="shade"
          className="absolute inset-0 bg-night opacity-0 motion-reduce:opacity-35"
        />

        <h1
          data-layer="title"
          className="hero-title absolute inset-x-0 top-[15.5%] px-4 text-center font-extrabold uppercase text-white"
        >
          {site.heroTitle.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        {/* Foto terpotong di lutut, jadi bagian bawahnya disembunyikan di balik tanah */}
        <div
          data-layer="person"
          className="absolute bottom-[25%] left-1/2 aspect-[920/1688] h-[45%] -translate-x-1/2 origin-bottom max-sm:h-[41%]"
        >
          <Image
            src="/hero/person.webp"
            alt=""
            fill
            sizes="25vh"
            loading="eager"
            className="object-contain object-bottom"
          />
        </div>

        <div
          data-layer="ground"
          className="absolute inset-x-0 -bottom-[10%] h-[45%]"
        >
          <Image
            src="/hero/ground.webp"
            alt=""
            fill
            sizes="(max-aspect-ratio: 16/9) 177vh, 100vw"
            loading="eager"
            className="object-cover object-top"
          />
        </div>

        <div
          data-layer="forest"
          className="pointer-events-none absolute inset-0 origin-[50%_45%] will-change-transform motion-reduce:hidden"
        >
          <Image
            src="/hero/forest.webp"
            alt=""
            fill
            sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-bottom"
          />
        </div>

        {/* Peralihan halus ke section berikutnya */}
        <div className="absolute inset-x-0 bottom-0 h-1/5 bg-linear-to-t from-night to-transparent" />
      </div>
    </section>
  );
}

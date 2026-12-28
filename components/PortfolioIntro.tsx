"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// "PORTOFOLIO" dalam Segoe UI Black, dijadikan path supaya bentuk dan titik
// zoom-nya sama di perangkat tanpa Segoe UI. Kalau path diganti, sesuaikan STEM dan viewBox.
const WORD =
  "M128.2 -93.8Q128.2 -79.5 120.9 -68.4Q113.7 -57.2 100.2 -51.1Q86.7 -45 68.8 -45H56V0H13.8V-140H71.2Q100.8 -140 114.5 -128.8Q128.2 -117.6 128.2 -93.8ZM83.6 -92.4Q83.6 -101 78.6 -105.4Q73.6 -109.8 64 -109.8H56V-75.2H65.4Q83.6 -75.2 83.6 -92.4ZM278.1 -70.4Q278.1 -49.3 269 -32.7Q260 -16 243.7 -6.8Q227.3 2.4 207.1 2.4Q187.4 2.4 171.2 -6.5Q155.1 -15.4 146.1 -31.6Q137.1 -47.8 137.1 -68.2Q137.1 -89.6 146.2 -106.6Q155.3 -123.7 171.7 -133.1Q188.1 -142.4 209 -142.4Q229.1 -142.4 245 -133.4Q260.8 -124.5 269.5 -108Q278.1 -91.4 278.1 -70.4ZM233.4 -69.2Q233.4 -86.5 226.8 -96.5Q220.1 -106.4 208.6 -106.4Q196 -106.4 189 -96.9Q181.9 -87.3 181.9 -69.8Q181.9 -52.7 188.9 -43.2Q195.9 -33.6 207.9 -33.6Q215.2 -33.6 221.1 -37.9Q227 -42.2 230.2 -50.2Q233.4 -58.2 233.4 -69.2ZM370.6 0 360.2 -30.2Q357.1 -39.1 352.3 -44.1Q347.5 -49.2 341.8 -49.2H340.1V0H297.9V-140H354Q383.4 -140 397.4 -130.4Q411.4 -120.8 411.4 -101.6Q411.4 -87.1 403.3 -77.3Q395.1 -67.6 379 -63.2V-62.8Q387.9 -60.1 393.8 -53.9Q399.7 -47.8 404.4 -35.6L418.2 0ZM366.6 -95.6Q366.6 -102.6 362.3 -106.7Q358 -110.8 348.8 -110.8H340.1V-78.8H347.8Q356.2 -78.8 361.4 -83.6Q366.6 -88.4 366.6 -95.6ZM505.2 -107V0H462.8V-107H423.6V-140H544.8V-107ZM694.8 -70.4Q694.8 -49.3 685.7 -32.7Q676.7 -16 660.4 -6.8Q644 2.4 623.8 2.4Q604.1 2.4 587.9 -6.5Q571.8 -15.4 562.8 -31.6Q553.8 -47.8 553.8 -68.2Q553.8 -89.6 562.9 -106.6Q572 -123.7 588.4 -133.1Q604.8 -142.4 625.7 -142.4Q645.8 -142.4 661.7 -133.4Q677.5 -124.5 686.2 -108Q694.8 -91.4 694.8 -70.4ZM650.1 -69.2Q650.1 -86.5 643.5 -96.5Q636.8 -106.4 625.3 -106.4Q612.7 -106.4 605.7 -96.9Q598.6 -87.3 598.6 -69.8Q598.6 -52.7 605.6 -43.2Q612.6 -33.6 624.6 -33.6Q631.9 -33.6 637.8 -37.9Q643.7 -42.2 646.9 -50.2Q650.1 -58.2 650.1 -69.2ZM756.8 -107V-81.8H798.4V-48.8H756.8V0H714.6V-140H802.4V-107ZM956.1 -70.4Q956.1 -49.3 947 -32.7Q937.9 -16 921.6 -6.8Q905.3 2.4 885.1 2.4Q865.3 2.4 849.2 -6.5Q833 -15.4 824 -31.6Q815 -47.8 815 -68.2Q815 -89.6 824.1 -106.6Q833.2 -123.7 849.6 -133.1Q866 -142.4 886.9 -142.4Q907 -142.4 922.9 -133.4Q938.8 -124.5 947.4 -108Q956.1 -91.4 956.1 -70.4ZM911.3 -69.2Q911.3 -86.5 904.7 -96.5Q898 -106.4 886.5 -106.4Q873.9 -106.4 866.9 -96.9Q859.9 -87.3 859.9 -69.8Q859.9 -52.7 866.8 -43.2Q873.8 -33.6 885.8 -33.6Q893.2 -33.6 899 -37.9Q904.9 -42.2 908.1 -50.2Q911.3 -58.2 911.3 -69.2ZM975.9 0V-140H1018.1V-33H1066.3V0ZM1084.1 0V-140H1126.3V0ZM1287 -70.4Q1287 -49.3 1277.9 -32.7Q1268.8 -16 1252.5 -6.8Q1236.2 2.4 1216 2.4Q1196.3 2.4 1180.1 -6.5Q1164 -15.4 1155 -31.6Q1146 -47.8 1146 -68.2Q1146 -89.6 1155.1 -106.6Q1164.2 -123.7 1180.6 -133.1Q1197 -142.4 1217.9 -142.4Q1238 -142.4 1253.9 -133.4Q1269.7 -124.5 1278.4 -108Q1287 -91.4 1287 -70.4ZM1242.3 -69.2Q1242.3 -86.5 1235.6 -96.5Q1229 -106.4 1217.5 -106.4Q1204.9 -106.4 1197.9 -96.9Q1190.8 -87.3 1190.8 -69.8Q1190.8 -52.7 1197.8 -43.2Q1204.8 -33.6 1216.8 -33.6Q1224.1 -33.6 1230 -37.9Q1235.8 -42.2 1239.1 -50.2Q1242.3 -58.2 1242.3 -69.2Z";

// Tengah batang huruf R, tempat "kamera" masuk; CENTER = tengah kata.
const STEM = { x: 319, y: -70 };
const CENTER = 650;

/** Kata PORTOFOLIO yang membesar saat digulir sampai layar menjadi putih. */
export default function PortfolioIntro() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set("[data-word]", { svgOrigin: `${STEM.x} ${STEM.y}` });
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
        // Skala 80 cukup agar batang R menutup layar HP yang tinggi sekalipun.
        .to("[data-word]", { scale: 80, duration: 1, ease: "expo.in" }, 0)
        .to("[data-word]", { rotation: -4, duration: 0.6 }, 0)
        .to("[data-word]", { x: CENTER - STEM.x, duration: 0.85, ease: "power2.in" }, 0);
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative h-[220vh] motion-reduce:h-svh"
    >
      <h2 className="sr-only">Portofolio</h2>
      {/* Yang diskalakan isi SVG, bukan elemennya: tetap tajam dan hemat memori di HP */}
      <svg
        aria-hidden
        viewBox="-99 -140 1498 140"
        className="sticky top-0 h-svh w-full fill-zinc-50"
      >
        <path data-word d={WORD} />
      </svg>
    </section>
  );
}

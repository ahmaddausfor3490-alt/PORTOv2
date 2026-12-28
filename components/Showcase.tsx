"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectsDialog from "@/components/ProjectsDialog";
import { about, showcase } from "@/data/site";

const { projects, pictures, linkedin, spotify } = showcase;

type Tile = {
  count?: number | string;
  label: string;
  wide?: boolean; // angka dan nama sejajar, huruf besar
  detail?: string;
  image?: string;
  profile?: typeof linkedin;
  href?: string; // tanpa alamat dan opensProjects = kartu tidak bisa diklik
  opensProjects?: boolean;
  className: string;
};

const tiles: Tile[] = [
  {
    count: projects.length,
    label: "Projects",
    wide: true,
    detail: projects.map((project) => project.name).join(", "),
    opensProjects: true,
    image: "/hero/peak-hd.webp",
    className: "col-span-2 max-lg:h-44 lg:col-span-3",
  },
  {
    count: pictures.length,
    label: "Pictures",
    image: pictures[0]?.src,
    href: "#gallery",
    className: "max-lg:h-48",
  },
  {
    label: "LinkedIn",
    href: linkedin.url,
    profile: linkedin,
    className: `bg-[#f3f6fd] max-lg:h-48 ${about.cvUrl ? "" : "lg:col-span-2"}`,
  },
];
if (about.cvUrl) {
  tiles.push({
    count: "CV",
    label: "Curriculum Vitae",
    href: about.cvUrl,
    className: "bg-brand max-lg:col-span-2 max-lg:h-32",
  });
}

const musicClass =
  "col-span-2 max-lg:h-96 lg:col-span-1 lg:col-start-4 lg:row-span-2 lg:row-start-1";
const gridClass =
  "grid grid-cols-2 gap-3.5 lg:h-[min(31rem,100svh-11rem)] lg:grid-cols-[repeat(3,1fr)_2.15fr] lg:grid-rows-[45fr_55fr]";

// Dua garis dari kiri, dua dari kanan; jalurnya sengaja tidak seragam.
const lines = [
  {
    d: "M-60 90C-7 113 172 158 260 230C348 302 450 425 470 520C490 615 433 748 380 800C327 852 197 858 150 830C103 802 77 675 100 630C123 585 235 528 290 560C345 592 440 727 430 820C420 913 290 1020 230 1120C170 1220 83 1307 70 1420C57 1533 90 1690 150 1800C210 1910 353 1988 430 2080C507 2172 568 2260 610 2350C652 2440 667 2531 680 2620C693 2709 687 2841 688 2885",
    className: "stroke-brand stroke-[18]",
  },
  {
    d: "M-60 520C-27 505 88 408 140 430C192 452 258 572 250 650C242 728 125 822 90 900C55 978 20 1053 40 1120C60 1187 207 1227 210 1300C213 1373 77 1468 60 1560C43 1652 110 1768 110 1850C110 1932 22 1987 60 2050C98 2113 242 2183 340 2230C438 2277 612 2282 650 2330C688 2378 561 2458 570 2520C579 2582 681 2639 705 2700C729 2761 711 2854 712 2885",
    className: "stroke-[#8fb1ff] stroke-[7]",
  },
  {
    d: "M1500 420C1467 410 1382 350 1300 360C1218 370 1067 413 1010 480C953 547 932 680 960 760C988 840 1108 898 1180 960C1252 1022 1365 1053 1390 1130C1415 1207 1329 1325 1330 1420C1331 1515 1410 1610 1395 1700C1380 1790 1322 1900 1240 1960C1158 2020 968 2003 900 2060C832 2117 822 2230 830 2300C838 2370 958 2417 950 2480C942 2543 813 2612 780 2680C747 2748 757 2851 752 2885",
    className: "stroke-[#1d4fc9] stroke-[14]",
  },
  {
    d: "M1500 60C1458 70 1312 75 1250 120C1188 165 1118 257 1130 330C1142 403 1302 482 1320 560C1338 638 1295 743 1240 800C1185 857 1020 847 990 900C960 953 1002 1063 1060 1120C1118 1177 1283 1177 1340 1240C1397 1303 1405 1410 1400 1500C1395 1590 1313 1697 1310 1780C1307 1863 1412 1933 1380 2000C1348 2067 1218 2140 1120 2180C1022 2220 857 2190 790 2240C723 2290 722 2403 720 2480C718 2557 773 2632 775 2700C777 2768 739 2854 732 2885",
    className: "stroke-[#8fb1ff] stroke-[7]",
  },
];

function WindowBar() {
  return (
    <div aria-hidden className="flex h-10 items-center gap-1.5 pl-1">
      {[0, 1, 2].map((dot) => (
        <span key={dot} className="size-2.5 rounded-full bg-white/25" />
      ))}
    </div>
  );
}

/** Isi kartu LinkedIn, mengikuti susunan kartu profil di LinkedIn. */
function LinkedInProfile({ name, location, organization, photo }: typeof linkedin) {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[32%] overflow-hidden bg-brand lg:h-[42%]"
      >
        <span className="absolute -left-[8%] top-1/2 aspect-square w-[62%] -translate-y-1/2 rounded-full bg-[#1d4fc9]" />
        <span className="absolute -left-[30%] top-1/2 aspect-square w-[62%] -translate-y-1/2 rounded-full bg-[#143a9c]" />
      </div>
      <Image
        src={photo}
        alt=""
        width={76}
        height={76}
        className="size-14 rounded-full border-2 border-[#f3f6fd] lg:size-[4.75rem]"
      />
      <div data-content className="mt-1.5 text-[#0b1020]">
        <h3 className="text-lg font-bold leading-tight tracking-tight lg:text-xl">
          <span className="sr-only">LinkedIn </span>
          {name}
        </h3>
        <p className="mt-0.5 text-xs leading-snug text-slate-600 max-sm:pr-5">{location}</p>
        <p className="mt-2 flex items-center gap-2 text-xs font-semibold leading-snug max-sm:hidden">
          <Image {...organization.logo} alt="" className="w-6" />
          {organization.name}
        </p>
        <span
          aria-hidden
          className="absolute bottom-3 right-3 grid size-5 place-items-center sm:bottom-5 sm:right-5 sm:size-6 rounded bg-[#0a66c2] text-sm font-extrabold leading-none text-white"
        >
          in
        </span>
      </div>
    </>
  );
}

/** Sketsa jendela biru yang membesar saat digulir, lalu berubah menjadi kartu asli. */
export default function Showcase() {
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    // Syaratnya harus sama dengan varian `pin` di globals.css.
    mm.add(
      "(min-width: 64rem) and (min-height: 37rem) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.set("[data-sketch]", { visibility: "visible" });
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
          .fromTo(
            "[data-window]",
            { scale: 0.5, yPercent: 12 },
            { scale: 0.78, yPercent: 4, rotationX: 16, rotationY: -20, rotationZ: -4, duration: 4 },
            0,
          )
          .to("[data-window]", {
            scale: 0.95, yPercent: 0, rotationX: -6, rotationY: 8, rotationZ: 1, duration: 3,
          })
          .to("[data-window]", {
            scale: 1, rotationX: 0, rotationY: 0, rotationZ: 0, duration: 1.5, ease: "power1.out",
          })
          .to("[data-heading]", { opacity: 0, y: -40, duration: 2 }, 1)
          .fromTo(
            "[data-sketch]",
            { "--reveal": "0%" },
            { "--reveal": "130%", duration: 5 },
            2.8,
          )
          .from("[data-content]", { autoAlpha: 0, duration: 1 }, 7.6)
          // Jeda supaya kartu yang sudah jadi sempat dilihat dan diklik.
          .to({}, { duration: 1.4 });

        gsap.fromTo(
          "[data-line]",
          { strokeDashoffset: 10000 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 75%",
              end: "bottom 20%",
              scrub: 0.6,
            },
          },
        );
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="relative mt-24 pin:h-[280vh]">
      {/* Garis yang tergambar mengikuti guliran, dari tepi layar sampai kata PORTOFOLIO */}
      <svg
        aria-hidden
        viewBox="0 0 1440 2900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-[10vh] left-1/2 -z-10 hidden h-[347vh] w-screen -translate-x-1/2 fill-none pin:block"
        strokeLinecap="round"
      >
        {lines.map((line) => (
          <path
            key={line.d}
            data-line
            d={line.d}
            // Angka besar karena GSAP membulatkan dashoffset ke piksel utuh.
            pathLength={10000}
            strokeDasharray="10000 11000"
            className={line.className}
          />
        ))}
      </svg>

      <div className="pin:sticky pin:top-0 pin:flex pin:h-svh pin:items-center pin:pt-12 pin:perspective-[1300px]">
        <h2
          data-heading
          className="text-center text-4xl font-extrabold tracking-tight max-lg:mb-10 sm:text-5xl lg:mb-12 pin:absolute pin:inset-x-0 pin:top-[15svh] pin:mb-0"
        >
          From Sketch to Website
        </h2>

        <div
          data-window
          className="relative w-full rounded-[1.4rem] border border-white/10 bg-[#0a1020] px-4 pb-4 shadow-2xl shadow-black/60"
        >
          <WindowBar />
          <div className={gridClass}>
            {tiles.map((tile) => {
              const Tag = tile.href ? "a" : tile.opensProjects ? "button" : "div";
              return (
                <Tag
                  key={tile.label}
                  onClick={tile.opensProjects ? () => dialog.current?.showModal() : undefined}
                  href={tile.href}
                  target={tile.href?.startsWith("#") ? undefined : tile.href && "_blank"}
                  className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-xl p-5 outline-offset-2 focus-visible:outline-2 focus-visible:outline-white ${tile.opensProjects ? "cursor-pointer text-left" : ""} ${tile.className}`}
                >
                  {tile.image && (
                    <>
                      <Image
                        src={tile.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 40rem, 100vw"
                        className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                      />
                      <span className="absolute inset-0 -z-10 bg-linear-to-t from-night/90 via-night/35 via-50% to-transparent" />
                    </>
                  )}
                  {tile.profile ? (
                    <LinkedInProfile {...tile.profile} />
                  ) : (
                    <div data-content>
                      <h3
                        className={`font-bold leading-tight tracking-tight ${tile.wide ? "flex items-baseline gap-3 text-3xl lg:text-4xl" : "text-xl"}`}
                      >
                        {tile.count && (
                          <span className="block text-6xl font-extrabold leading-none">
                            {tile.count}
                          </span>
                        )}
                        <span>{tile.label}</span>
                      </h3>
                      {tile.detail && (
                        <p className="mt-1.5 text-sm font-medium text-white/85">
                          {tile.detail}
                        </p>
                      )}
                    </div>
                  )}
                  {(tile.href || tile.opensProjects) && (
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      className="absolute right-5 top-5 size-5 fill-none stroke-current stroke-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  )}
                </Tag>
              );
            })}
            <div className={`overflow-hidden rounded-xl bg-[#1f1f1f] ${musicClass}`}>
              <iframe
                data-content
                title="Playlist Spotify"
                src={`https://open.spotify.com/embed/${spotify.match(/(playlist|album|track)\/\w+/)?.[0]}?theme=0`}
                loading="lazy"
                allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                className="size-full"
              />
            </div>
          </div>

          <div
            data-sketch
            aria-hidden
            className="showcase-sketch pointer-events-none invisible absolute -inset-px rounded-[1.4rem] bg-[#2458d3] px-4 pb-4"
          >
            <WindowBar />
            <div className={gridClass}>
              {[...tiles.map((tile) => tile.className), musicClass].map((className) => (
                <div
                  key={className}
                  className={`flex items-end rounded-xl border border-[#8db0ff] p-5 ${className} ${className === musicClass ? "bg-[#1d469f]" : "bg-[#4a80f5]!"}`}
                >
                  <span className="h-3 w-1/2 rounded bg-white/25" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <ProjectsDialog ref={dialog} />
    </section>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Showcase from "@/components/Showcase";
import Timeline from "@/components/Timeline";
import { about, education, experience, site } from "@/data/site";

const buttonClass =
  "mt-7 inline-block rounded-xl bg-brand px-6 py-3 text-center font-bold text-white outline-offset-4 transition-colors hover:bg-[#1f55d6] focus-visible:outline-2 focus-visible:outline-white max-lg:w-full";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    // Siluet biru larut dari kepala ke bawah dan berganti menjadi foto asli.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(".about-silhouette", { visibility: "visible" });
      gsap.fromTo(
        ".about-silhouette",
        { "--reveal": "100%" },
        {
          "--reveal": "0%",
          ease: "none",
          scrollTrigger: {
            trigger: "[data-photo]",
            start: "top 72%",
            end: "top 38%",
            scrub: 0.6,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id="about"
      className="relative mx-auto w-[min(72rem,100%-3rem)] pb-24 pt-[max(7rem,17svh)]"
    >
      <h2 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
        About Me
      </h2>

      <div className="mt-14 grid items-center max-lg:mx-auto max-lg:max-w-lg lg:mt-16 lg:grid-cols-[1fr_minmax(0,25rem)_1fr] lg:gap-10">
        <div
          data-photo
          className="relative mx-auto w-[min(17rem,70vw)] lg:order-2 lg:w-full"
        >
          {/* Cahaya di belakang badan supaya jaket hitam tidak hilang di latar gelap */}
          <div
            aria-hidden
            className="absolute -inset-x-[18%] lg:-inset-x-[22%] -bottom-[4%] top-[4%] bg-[radial-gradient(closest-side,rgb(74_128_255/.75),rgb(43_102_240/.38)_50%,transparent)]"
          />
          <div className="relative aspect-507/780 mask-[linear-gradient(to_bottom,black_72%,transparent_98%)]">
            <Image
              src={about.photo}
              alt={`Foto ${site.name}`}
              fill
              sizes="(min-width: 1024px) 25rem, 17rem"
              className="object-cover object-top"
            />
            <div
              aria-hidden
              className="about-silhouette absolute inset-0 motion-reduce:hidden"
            >
              <div
                className="absolute inset-0 bg-brand bg-[url(/topo.svg)] bg-size-[720px_450px] mask-cover mask-top"
                style={{ maskImage: `url(${about.photo})` }}
              />
            </div>
          </div>
        </div>

        <div className="lg:order-1 lg:pb-32">
          <h3 className="font-extrabold leading-[1.04] tracking-tight">
            <span className="block text-4xl text-[#4a80ff] lg:text-5xl">
              Hi, I&apos;m
            </span>
            <span className="block text-6xl lg:text-7xl">{site.name}</span>
          </h3>
          <p className="mt-4 text-lg font-semibold text-slate-300">
            {about.role}
          </p>
          {about.cvUrl && (
            <a href={about.cvUrl} target="_blank" className={buttonClass}>
              View CV
            </a>
          )}
        </div>

        <div className="max-lg:mt-6 lg:order-3 lg:pb-32">
          <p className="text-pretty leading-relaxed text-slate-300 lg:text-lg">
            {about.bio}
          </p>
          {about.projectsUrl && (
            <a href={about.projectsUrl} className={buttonClass}>
              View Projects
            </a>
          )}
        </div>
      </div>

      <div className="mt-20 grid gap-16 max-lg:mx-auto max-lg:max-w-lg lg:mt-24 lg:grid-cols-2 lg:gap-14">
        <Timeline heading="Education" items={education} />
        <Timeline heading="Experience" items={experience} />
      </div>

      <Showcase />
    </section>
  );
}

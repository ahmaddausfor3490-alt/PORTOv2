import Image from "next/image";
import type { Ref } from "react";
import { showcase } from "@/data/site";

const linkClass =
  "rounded-full px-4 py-2 text-sm font-semibold transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-white";

/** Jendela daftar proyek, dibuka dari kartu Projects di Showcase. */
export default function ProjectsDialog({ ref }: { ref: Ref<HTMLDialogElement> }) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="projects-title"
      // Klik di luar isi (latar gelap) menutup jendela.
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className="m-auto max-h-[88svh] w-[min(64rem,100%-2rem)] overscroll-contain rounded-3xl border border-white/10 bg-[#0a1020] text-[#f5f6ff] shadow-2xl backdrop:bg-night/80 backdrop:backdrop-blur-sm"
    >
      <div className="px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="sticky top-0 z-10 -mx-5 flex items-center justify-between bg-[#0a1020] px-5 py-5 sm:-mx-8 sm:px-8">
          <h2 id="projects-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Projects
          </h2>
          <form method="dialog">
            <button
              aria-label="Tutup"
              className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-5 stroke-current stroke-2">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </form>
        </div>

        <ul className="grid gap-x-6 gap-y-9 md:grid-cols-2">
          {showcase.projects.map((project) => (
            <li key={project.name} className="flex flex-col">
              <Image
                src={project.image}
                alt={`Tampilan ${project.name}`}
                width={1200}
                height={750}
                sizes="(min-width: 768px) 29rem, 100vw"
                className="aspect-16/10 w-full rounded-xl object-cover object-top border border-white/10"
              />
              <h3 className="mt-4 text-xl font-bold tracking-tight">{project.name}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-white/75">
                {project.description}
              </p>
              <p className="mt-2.5 text-sm font-semibold text-[#8fb1ff]">
                {project.tech.join(" · ")}
              </p>
              <div className="mt-4 flex gap-2.5 empty:hidden">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    className={`${linkClass} bg-brand hover:bg-[#1d4fc9]`}
                  >
                    Coba<span className="sr-only"> {project.name}</span>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    className={`${linkClass} bg-white/10 hover:bg-white/20`}
                  >
                    GitHub<span className="sr-only"> {project.name}</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}

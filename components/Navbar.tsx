"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { navItems } from "@/data/site";

/** Pil ringkas: menampilkan section aktif, melebar jadi menu lengkap saat disentuh. */
export default function Navbar() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const openedByKeyboard = useRef(false);

  // Tandai menu sesuai section yang sedang berada di tengah layar.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(navItems.findIndex((item) => item.id === entry.target.id));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { id } of navItems) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  // Lebar pil mengikuti isi yang tampil, termasuk saat font selesai dimuat.
  useLayoutEffect(() => {
    const content = open ? list.current : button.current;
    if (!content) return;
    const fit = () => {
      if (nav.current) nav.current.style.width = `${content.offsetWidth}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(content);
    return () => observer.disconnect();
  }, [active, open]);

  useEffect(() => {
    if (!open) return;

    if (openedByKeyboard.current) {
      openedByKeyboard.current = false;
      list.current?.querySelector<HTMLElement>("[aria-current]")?.focus();
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <nav
      ref={nav}
      aria-label="Navigasi utama"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
      onBlur={(event) => {
        // Tutup saat fokus keyboard keluar, tapi tidak saat kursor masih di atasnya.
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) setOpen(false);
      }}
      className="fixed left-1/2 top-5 z-50 flex h-11 -translate-x-1/2 justify-center overflow-hidden rounded-full bg-panel text-sm font-semibold text-white shadow-lg shadow-black/25 transition-[width] duration-450 ease-[cubic-bezier(.22,1,.36,1)] outline-2 outline-offset-2 outline-transparent has-[button:focus-visible]:outline-white motion-reduce:transition-none"
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="menu-utama"
        aria-label={`${navItems[active].label}, buka menu`}
        onClick={(event) => {
          openedByKeyboard.current = event.detail === 0;
          setOpen(true);
        }}
        className={`flex h-full w-max shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap px-5 outline-none transition-opacity duration-200 motion-reduce:transition-none ${open ? "pointer-events-none opacity-0" : ""}`}
        tabIndex={open ? -1 : 0}
      >
        {navItems[active].label}
        <span aria-hidden className="grid gap-1">
          <span className="h-0.5 w-3.5 rounded-full bg-current" />
          <span className="h-0.5 w-3.5 rounded-full bg-current" />
        </span>
      </button>

      <ul
        ref={list}
        id="menu-utama"
        className={`absolute left-1/2 top-0 flex h-full w-max -translate-x-1/2 items-center px-1.5 transition-opacity duration-200 motion-reduce:transition-none ${open ? "opacity-100 delay-100" : "invisible opacity-0"}`}
      >
        {navItems.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === index ? "true" : undefined}
              onClick={(event) => {
                // Tetap terbuka hanya selama kursor mouse masih di atasnya.
                const mouse = matchMedia("(hover: hover)").matches;
                if (!mouse || !event.currentTarget.matches(":hover")) setOpen(false);
              }}
              className={`block rounded-full px-3 py-1.5 outline-offset-[-2px] transition-colors focus-visible:outline-2 focus-visible:outline-white sm:px-4 ${active === index ? "bg-brand" : "hover:bg-white/12"}`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

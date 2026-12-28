/** Garis kontur peta di latar gelap. Letakkan di dalam wadah `relative`. */
export default function TopoBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 bg-[url(/topo.svg)] bg-size-[1440px_900px] bg-top opacity-9 mask-[linear-gradient(to_bottom,transparent,black_24rem)]"
    />
  );
}

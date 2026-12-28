import type { Metadata, Viewport } from "next";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.name} | Portofolio`,
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#030610" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="antialiased">
      <body>{children}</body>
    </html>
  );
}

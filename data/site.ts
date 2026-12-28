import pictures from "./pictures.json";
import projects from "./projects.json";

// Ubah isi website dari file ini, tanpa menyentuh komponen.
export const site = {
  name: "Firdaus",
  description:
    "Portofolio mahasiswa Teknologi Informasi yang berfokus pada pengembangan web.",
  heroTitle: ["Welcome to my", "Portfolio"],
};

export const about = {
  role: "Junior Web Developer",
  bio: "Saya mahasiswa Teknologi Informasi di UIN Antasari yang menekuni pengembangan web. Saya menganalisis kebutuhan, merancang alur sistem, lalu membangunnya menjadi web interaktif dengan Next.js, React, dan Tailwind CSS.",
  photo: "/about/portrait.webp",
  // Tombol hanya tampil bila alamatnya diisi.
  cvUrl: "", // contoh: "/cv.pdf" (simpan filenya di folder public)
  projectsUrl: "", // alamat daftar proyek, misalnya profil GitHub
};

export type TimelineItem = {
  place: string;
  title: string;
  detail: string;
  tag?: string;
  period?: string; // dikosongkan = tidak ditampilkan
  logo: { src: string; width: number; height: number };
  extraLogo?: { src: string; width: number; height: number; alt: string };
};

const hmtiLogo = { src: "/logos/hmti-transparan.webp", width: 128, height: 124 };

export const education: TimelineItem[] = [
  {
    place: "UIN Antasari Banjarmasin",
    title: "Teknologi Informasi",
    detail: "Fakultas Dakwah dan Ilmu Komunikasi",
    period: "2024 – Sekarang",
    logo: { src: "/logos/uin-antasari.webp", width: 166, height: 239 },
    extraLogo: {
      src: "/logos/teknologi-informasi-putih.webp",
      width: 189,
      height: 240,
      alt: "Logo Teknologi Informasi UIN Antasari",
    },
  },
  {
    place: "MAN Tanah Laut",
    title: "Jurusan IPA",
    detail: "Madrasah Aliyah Negeri",
    logo: { src: "/logos/kemenag.webp", width: 200, height: 179 },
  },
];

export const experience: TimelineItem[] = [
  {
    place: "HMTI UIN Antasari",
    title: "Anggota Departemen Kemahasiswaan",
    detail: "Himpunan Mahasiswa Teknologi Informasi",
    tag: "Kabinet Savarya",
    period: "2026/2027",
    logo: hmtiLogo,
  },
  {
    place: "HMTI UIN Antasari",
    title: "Anggota Departemen Hubungan dan Kerja Sama",
    detail: "Himpunan Mahasiswa Teknologi Informasi",
    tag: "Kabinet Arnanta",
    period: "2025/2026",
    logo: hmtiLogo,
  },
];

const linkedinUrl =
  "https://www.linkedin.com/in/ahmad-firdaus-60a8bb390";

// Isi projects.json dan pictures.json diubah lewat Pages CMS (formulirnya di .pages.yml).
type Project = {
  name: string;
  description: string;
  tech: string[];
  image: string;
  demo?: string | null; // tombol hanya tampil bila alamatnya diisi
  github?: string | null;
};
type Picture = { src: string; alt: string; wide?: boolean | null };

// Isi kartu di bawah Experience. Angkanya dihitung otomatis dari jumlah isi.
export const showcase = {
  projects: projects as Project[],
  pictures: pictures as Picture[],
  linkedin: {
    url: linkedinUrl,
    name: "Ahmad Firdaus",
    location: "Banjarmasin, Kalimantan Selatan",
    organization: { name: "HMTI UIN Antasari", logo: hmtiLogo },
    photo: "/about/linkedin.webp",
  },
  // CONTOH, ganti dengan playlist sendiri: Spotify > Bagikan > Salin tautan.
  spotify: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M",
};

export const email = "ahmaddausfor3490@gmail.com";

// Logo tiap label ada di components/Contact.tsx.
export const socials = [
  { label: "LinkedIn", handle: "Ahmad Firdaus", url: linkedinUrl },
  { label: "GitHub", handle: "ahmaddausfor3490-alt", url: "https://github.com/ahmaddausfor3490-alt" },
  { label: "Instagram", handle: "@firdauskiee7", url: "https://www.instagram.com/firdauskiee7" },
] as const;

// `id` harus sama dengan atribut id pada <section>.
export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

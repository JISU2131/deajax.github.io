import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/laravel.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/ai.png";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/figma.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Laravel",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Bootstrap",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "Adobe Illustrator",
    ket: "Design App",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "Canva",
    ket: "Design App",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "1100",
  },
];

import Proyek1 from "/assets/proyek/proyek1.webp";
import Proyek2 from "/assets/proyek/proyek2.webp";
import Proyek3 from "/assets/proyek/proyek3.webp";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Website Banking Smart System",
    desk: "Banking Smart System adalah website berbasis sistem informasi yang digunakan untuk mengelola data nasabah, transaksi, saldo rekening, dan laporan harian secara digital, efisien, dan terintegrasi.",
    tools: ["HTML", "CSS", "Javascript", "PHP Native"],
    dad: "200",
    galeri: [Proyek1, Proyek1, Proyek1, Proyek1],
    detail: {
      status: "Selesai",
      tahun: "2023",
      kategori: "Web Development",
    }, // Pakai gambar utama dulu
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Website Kos-Kosan",
    desk: "Website Sistem Informasi Sewa Kamar Kos adalah platform berbasis web yang digunakan untuk mengelola data kamar, penyewa, transaksi pembayaran, serta laporan sewa secara digital dan terstruktur, sehingga mempermudah pemilik maupun penyewa dalam proses administrasi kos.",
    tools: ["HTML", "CSS", "Javascript", "Laravel", "Tailwind CSS"],
    dad: "300",
    galeri: [Proyek2, Proyek2, Proyek2, Proyek2],
    detail: {
      status: "Selesai",
      tahun: "2025",
      kategori: "Web Development",
    }, // Pakai gambar utama dulu
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "Website Portfolio",
    desk: "Website Portfolio adalah situs pribadi berbasis web yang digunakan untuk menampilkan profil, pengalaman, keterampilan, dan hasil karya seseorang secara profesional, sebagai media promosi diri dan portofolio digital.",
    tools: ["Vite", "ReactJS", "TailwindCSS"],
    dad: "400",
    galeri: [Proyek3, Proyek3, Proyek3, Proyek3],
    detail: {
      status: "Selesai",
      tahun: "2025",
      kategori: "Web Development",
    }, // Pakai gambar utama dulu
  },
];

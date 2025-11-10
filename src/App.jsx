import DataImage from "./data";
import { listProyek, listTools } from "./data";
import { useState } from "react";
import { X } from "lucide-react";

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenGallery = (proyek) => {
    setSelectedProject(proyek);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  };

  const handleClose = () => {
    setIsOpen(false);
    document.body.style.overflow = "unset";
    setTimeout(() => setSelectedProject(null), 300);
  };
  return (
    <>
      {/* Branda */}
      <div className="hero grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto px-8 py-12" data-aos="fade-up" data-aos-once="true">
        <div className="space-y-6">
          <div className="flex items-center gap-3 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img src={DataImage.HeroImage} alt="Hero Image" className="w-10 rounded-md" loading="lazy" />
            <q>Triying to be better😍</q>
          </div>

          <h1 className="text-5xl/tight font-bold mb-6">Hi, Saya I Made Aji Suryangga Wedanta, S.Kom</h1>

          <p className="text-base/loose mb-6 opacity-55">Selamat datang di website portfolio saya😁👍</p>

          <div className="flex items-center gap-4">
            <a href="/CV_AjiSuryangga.pdf" download="CV_AjiSuryangga.pdf" className="bg-violet-800 p-4 rounded-2xl hover:bg-violet-600 flex items-center gap-2">
              Download CV <i className="ri-download-line"></i>
            </a>
            <a href="#proyek" className="bg-zinc-800 p-4 rounded-2xl hover:bg-zinc-600">
              Lihat Proyek <i class="ri-arrow-down-line"></i>
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <img src={DataImage.HeroImage} alt="Hero Image" className="w-[500px] rounded-3xl" loading="lazy" />
        </div>
      </div>
      {/* Branda */}

      {/* Tentang */}
      <div className="tentang mt-32 py-10 px-4 md:px-8 lg:px-16" data-aos="fade-up" data-aos-once="true" id="tentang">
        <div className="w-full mx-auto p-6 md:p-8 lg:p-10 bg-zinc-800 rounded-lg">
          <img src={DataImage.HeroImage} alt="image" className="w-12 h-12 rounded-full object-cover mb-10 sm:hidden" loading="lazy" />

          {/* Baris 1: Halo Perkenalkan & Sosial Media */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            {/* Halo, Perkenalkan */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Halo, Perkenalkan</h2>
              <p className="text-sm md:text-base/loose opacity-70">
                Saya merupakan lulusan Program Studi S1 Sistem Komputer, ITB STIKOM Bali dengan IPK 3,67 (Predikat Sangat Memuaskan). Memiliki minat di bidang pengembangan web dan sistem informasi, serta berpengalaman magang di bidang IT
                Support dan Frontend Develover. lahir di Mataram, 07 September 2002. Saya pribadi yang disiplin, komunikatif, mampu bekerja sama dalam tim, dan siap ditempatkan di mana saja.
              </p>
            </div>

            {/* Sosial Media */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Sosial Media</h2>
              <p className="text-sm md:text-base/loose mb-6 opacity-70">
                Saya aktif di berbagai media sosial. Di Instagram, saya berbagi keseharian dan kegiatan. Di YouTube, saya membuat konten tutorial dan gaming wadah kreativitas visual. TikTok saya berisi video seputar game, berbagi tips
                tentang game dan santai, sementara di LinkedIn, saya menampilkan sisi profesional dan pengalaman kerja.
              </p>
              <div className="flex items-center gap-4">
                <a href="http://youtube.com/@tanticore" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-red-500 transition-colors">
                  <i className="ri-youtube-fill"></i>
                </a>
                <a href="https://www.instagram.com/adeajikkkk?utm_source=qr&igsh=bmltYW5ibDl5ZjJ1" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-pink-500 transition-colors">
                  <i className="ri-instagram-fill"></i>
                </a>
                <a href="https://www.tiktok.com/@dea_rispek" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-violet-500 transition-colors">
                  <i className="ri-tiktok-fill"></i>
                </a>
                <a href="https://www.linkedin.com/in/i-made-aji-suryangga-wedanta-5567bb391/" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-blue-500 transition-colors">
                  <i className="ri-linkedin-box-fill"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Magang BSS - Full Width */}
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Magang di BSS di Badung</h2>
            <p className="text-sm md:text-base/loose opacity-70">
              Saya menjalani magang di Banking Smart System di Badung (BSS) selama 3 bulan. Selama magang, saya membantu perawatan dan perbaikan perangkat komputer dan jaringan internal. Mendukung pengelolaan sistem informasi internal.
              Membantu tim IT dalam perancangan dan implementasi website. Berperan aktif dalam kegiatan dokumentasi dan publikasi media sosial. Bertanggung jawab dalam publikasi kegiatan dan promosi konten digital Membantu tim IT dalam
              pemeliharaan Aplikasi dan database kantor.
            </p>
          </div>

          {/* Riwayat Pendidikan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            {/* Deskripsi */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Riwayat Pendidikan Saya</h2>
              <p className="text-sm md:text-base/loose opacity-70">
                Saya memulai pendidikan di TK Don Bosco yang berlokasi di Mataram, Lombok Barat. Setelah menyelesaikan pendidikan taman kanak-kanak, saya melanjutkan ke SD Negeri 1 Taman Sari di Kecamatan Gunung Sari, Lombok Barat, dan
                berhasil menamatkan pendidikan dasar di sana. Pendidikan menengah pertama saya tempuh di SMP Negeri 1 Mataram, Lombok Barat, kemudian saya melanjutkan ke SMA Negeri 6 Mataram, tempat saya menyelesaikan pendidikan menengah
                atas sekaligus mengembangkan kemampuan akademik dan keterampilan sosial. Setelah lulus dari SMA, saya melanjutkan studi ke jenjang pendidikan tinggi di ITB STIKOM Bali, yang berlokasi di Renon, Denpasar, Bali. Saya telah
                menyelesaikan pendidikan pada Program Studi Sistem Komputer dan resmi lulus dari ITB STIKOM Bali. Melalui program ini, saya memperoleh pengetahuan dan keterampilan di bidang teknologi dan informasi yang menjadi bekal penting
                dalam karier profesional saya ke depan.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <i className="ri-graduation-cap-fill text-xl text-violet-500 mt-1"></i>
                <div>
                  <p className="font-semibold">
                    <a href="https://www.google.com/maps/search/TK+Donboscow+Mataram" target="_blank" rel="noopener noreferrer" className="hover:text-violet-500 transition-colors cursor-pointer">
                      TK Don Bosco
                    </a>
                    <span className="font-normal opacity-70"> (2008–2009)</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <i className="ri-school-fill text-xl text-violet-500 mt-1"></i>
                <div>
                  <p className="font-semibold">
                    <a href="https://www.google.com/maps/search/SD+1+Taman+Sari+Mataram" target="_blank" rel="noopener noreferrer" className="hover:text-violet-500 transition-colors cursor-pointer">
                      SD 1 Taman Sari
                    </a>
                    <span className="font-normal opacity-70"> (2009–2015)</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <i className="ri-school-fill text-xl text-violet-500 mt-1"></i>
                <div>
                  <p className="font-semibold">
                    <a href="https://www.google.com/maps/search/SMP+Negeri+1+Mataram" target="_blank" rel="noopener noreferrer" className="hover:text-violet-500 transition-colors cursor-pointer">
                      SMP Negeri 1 Mataram
                    </a>
                    <span className="font-normal opacity-70"> (2015–2018)</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <i className="ri-school-fill text-xl text-violet-500 mt-1"></i>
                <div>
                  <p className="font-semibold">
                    <a href="https://www.google.com/maps/search/SMA+Negeri+6+Mataram" target="_blank" rel="noopener noreferrer" className="hover:text-violet-500 transition-colors cursor-pointer">
                      SMA Negeri 6 Mataram
                    </a>
                    <span className="font-normal opacity-70"> (2019–2021)</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer dengan gambar dan statistik */}
          <div className="flex items-center justify-between">
            <img src={DataImage.HeroImage} alt="image" className="w-12 h-12 rounded-full object-cover sm:block hidden" loading="lazy" />
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">
                  4 <span className="text-violet-500">+</span>
                </h1>
                <p>proyek selesai</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">
                  1 <span className="text-violet-500">+</span>
                </h1>
                <p>tahun pengalaman</p>
              </div>
            </div>
          </div>
        </div>

        <div className="tools mt-32">
          <h1 className="text-4xl/snug font-bold mb-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
            Tools yang dipakai
          </h1>
          <p className="xl:w-2/5 lg:w-2/5 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
            Berikut ini beberapa tools yang saya pakai untuk pembuatan website ataupun design
          </p>
          <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((tool) => (
              <div className="flex item-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group" data-aos="fade-up" data-aos-duration="1000" data-aos-delay={tool.dad} data-aos-once="true" key={tool.id}>
                <img src={tool.gambar} alt="tools-image" className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900" loading="lazy" />
                <div>
                  <h4 className="font-bold">{tool.nama}</h4>
                  <p className="opacity-50">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Tentang */}

      {/* Proyek */}
      <div className="proyek mt-32 py-10" id="proyek">
        <h1 className="text-center text-4xl/snug font-bold mb-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          Proyek Saya
        </h1>

        <p className="text-base/loose opacity-50 text-center" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="150" data-aos-once="true">
          Berikut ini adalah proyek yang saya buat.
        </p>

        <div className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {listProyek.map((proyek) => (
            <div className="p-4 bg-zinc-800 rounded-md transition-transform duration-300 hover:scale-[1.02]" key={proyek.id} data-aos="fade-up" data-aos-duration="1000" data-aos-delay={proyek.dad} data-aos-once="true">
              <img src={proyek.gambar} alt={proyek.nama} loading="lazy" className="w-full rounded-md" />
              <div>
                <h1 className="text-2xl font-bold my-4">{proyek.nama}</h1>
                <p className="text-base/loose mb-4">{proyek.desk.split(" ").length > 10 ? proyek.desk.split(" ").slice(0, 10).join(" ") + " ..." : proyek.desk}</p>

                <div className="flex flex-wrap gap-2">
                  {proyek.tools.map((tool, index) => (
                    <p className="py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold text-sm" key={index}>
                      {tool}
                    </p>
                  ))}
                </div>

                <div className="mt-8 text-center">
                  <button onClick={() => handleOpenGallery(proyek)} className="bg-violet-700 p-3 rounded-lg block w-full border border-zinc-600 hover:bg-violet-600 transition-colors duration-300">
                    Lihat Galeri
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Proyek */}

      {/* Pop-up Modal */}
      {isOpen && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`} onClick={handleClose}>
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>

          <div
            className={`relative bg-zinc-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto transform transition-all duration-300 ${isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={handleClose} className="absolute top-4 right-4 z-10 bg-zinc-900/80 hover:bg-zinc-900 text-white p-2 rounded-full transition-colors duration-300 shadow-lg" aria-label="Close modal">
              <X size={24} />
            </button>

            {selectedProject && (
              <div className="p-6 sm:p-8">
                <div className="mb-6 overflow-hidden rounded-lg">
                  <img src={selectedProject.gambar} alt={selectedProject.nama} className="w-full h-auto rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-500" />
                </div>

                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold mb-4">{selectedProject.nama}</h2>
                  <p className="text-base sm:text-lg text-zinc-300 mb-6 leading-relaxed">{selectedProject.desk}</p>

                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3">Teknologi yang Digunakan:</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tools.map((tool, index) => (
                        <span key={index} className="py-2 px-4 border border-violet-500 bg-violet-700/30 rounded-md font-semibold text-sm hover:bg-violet-700/50 transition-colors">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-zinc-900/50 rounded-lg p-4 sm:p-6">
                    <h3 className="text-xl font-semibold mb-3">Detail Proyek:</h3>
                    <div className="space-y-2 text-zinc-300">
                      <p className="flex items-start">
                        <span className="font-semibold mr-2 min-w-[80px]">Status:</span>
                        <span>{selectedProject.detail.status}</span>
                      </p>
                      <p className="flex items-start">
                        <span className="font-semibold mr-2 min-w-[80px]">Tahun:</span>
                        <span>{selectedProject.detail.tahun}</span>
                      </p>
                      <p className="flex items-start">
                        <span className="font-semibold mr-2 min-w-[80px]">Kategori:</span>
                        <span>{selectedProject.detail.kategori}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Contact */}
      <div className="kontak mt-32 px-4 md:px-8 lg:px-10 py-10" id="kontak">
        <h1 className="text-3xl md:text-4xl mb-2 font-bold text-center" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          Kontak
        </h1>
        <p className="text-base/loose text-center mb-10 opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
          Hubungi saya
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const nama = e.target.nama.value;
            const email = e.target.email.value;
            const pesan = e.target.pesan.value;

            const message = `Halo, saya ${nama}%0AEmail: ${email}%0A%0APesan: ${pesan}`;
            const waUrl = `https://wa.me/6281228609165?text=${message}`;

            window.open(waUrl, "_blank");
          }}
          className="bg-zinc-800 p-6 md:p-8 lg:p-10 w-full max-w-2xl mx-auto rounded-md"
          autoComplete="off"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="500"
          data-aos-once="true"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Nama Lengkap</label>
              <input type="text" name="nama" placeholder="masukan nama...." className="border border-zinc-500 p-2 rounded-md bg-transparent text-white w-full" required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Email</label>
              <input type="email" name="email" placeholder="masukan email...." className="border border-zinc-500 p-2 rounded-md bg-transparent text-white w-full" required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold" htmlFor="pesan">
                Pesan
              </label>
              <textarea name="pesan" id="pesan" rows="7" placeholder="pesan..." className="border border-zinc-500 p-2 rounded-md bg-transparent text-white w-full resize-none" required></textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="bg-violet-800 p-4 rounded-2xl hover:bg-violet-600 w-full cursor-pointer">
                Kirim Pesan
              </button>
            </div>
          </div>
        </form>
      </div>
      {/* Contact */}
      {/* Footer */}
      <footer className="mt-20 sm:mt-24 md:mt-28 lg:mt-32 bg-zinc-900 py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            {/* Profil */}
            <div className="space-y-3 sm:space-y-4 sm:col-span-2 lg:col-span-1">
              <h3 className="text-xl sm:text-2xl font-bold text-violet-500">I Made Aji Suryangga Wedanta,S.Kom</h3>
              <div className="space-y-2 text-sm sm:text-base opacity-70">
                <p className="font-semibold text-white opacity-100">Alamat Saya</p>
                <p className="break-words">Email: deastikom01@gmail.com</p>
                <p className="leading-relaxed">
                  Jln. Raya Tanjung, Rendang Bajur, Gunungsari, Taman Sari, Lombok Barat, Nusa Tenggara Barat
                  <br className="hidden sm:inline" />
                  <span className="sm:hidden"> </span>Kota Mataram, Lombok 83351
                </p>
              </div>
            </div>

            {/* Kategori Tulisan */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold">Kategori Tulisan</h3>
              <ul className="space-y-1.5 sm:space-y-2 text-sm sm:text-base opacity-70">
                <li>
                  <a href="#" className="hover:text-violet-500 transition-colors inline-block">
                    Programming
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-500 transition-colors inline-block">
                    Web Developer
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-violet-500 transition-colors inline-block">
                    Content Creator
                  </a>
                </li>
              </ul>
            </div>

            {/* Tautan */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold">Tautan</h3>
              <ul className="space-y-1.5 sm:space-y-2 text-sm sm:text-base opacity-70">
                <li>
                  <a href="#beranda" className="hover:text-violet-500 transition-colors inline-block">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#tentang" className="hover:text-violet-500 transition-colors inline-block">
                    Tentang
                  </a>
                </li>
                <li>
                  <a href="#proyek" className="hover:text-violet-500 transition-colors inline-block">
                    Projek
                  </a>
                </li>

                <li>
                  <a href="#kontak" className="hover:text-violet-500 transition-colors inline-block">
                    Kontak
                  </a>
                </li>
              </ul>
            </div>

            {/* Sosial Media */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold">Ikuti Saya</h3>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <a href="http://youtube.com/@tanticore" target="_blank" rel="noopener noreferrer" className="text-2xl sm:text-3xl hover:text-red-500 transition-colors">
                  <i className="ri-youtube-fill"></i>
                </a>
                <a href="https://www.instagram.com/adeajikkkk?utm_source=qr&igsh=bmltYW5ibDl5ZjJ1" target="_blank" rel="noopener noreferrer" className="text-2xl sm:text-3xl hover:text-pink-500 transition-colors">
                  <i className="ri-instagram-fill"></i>
                </a>
                <a href="https://www.tiktok.com/@dea_rispek" target="_blank" rel="noopener noreferrer" className="text-2xl sm:text-3xl hover:text-violet-500 transition-colors">
                  <i className="ri-tiktok-fill"></i>
                </a>
                <a href="https://www.linkedin.com/in/i-made-aji-suryangga-wedanta-5567bb391/" target="_blank" rel="noopener noreferrer" className="text-2xl sm:text-3xl hover:text-blue-500 transition-colors">
                  <i className="ri-linkedin-box-fill"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8 border-t border-zinc-700 text-center">
            <p className="text-xs sm:text-sm opacity-70">© {new Date().getFullYear()} I Made Aji Suryangga Wedanta</p>
          </div>
        </div>
      </footer>
      {/* Footer */}
    </>
  );
}

export default App;

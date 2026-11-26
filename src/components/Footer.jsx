import Logo from "./Logo";
import { institutionLogos } from "../data/k3Data";

export default function Footer() {
  return (
    <footer className="bg-[#101820] py-16 text-white">
      <div className="mx-auto w-[92%] max-w-[1180px]">
        <div className="flex flex-wrap items-start justify-between gap-8 border-b border-white/10 pb-10">
          <div>
            <a href="#home" aria-label="SafeWash">
              <Logo variant="white" className="h-9 w-auto" />
            </a>
            <p className="mt-3 max-w-sm text-sm text-white/65">
              Kerja aman dimulai dari kebiasaan yang benar.
            </p>

            <div className="mt-6">
              <span className="block text-[11px] font-bold tracking-widest text-[#4ADE80] uppercase">
                Didukung Oleh
              </span>
              <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                {institutionLogos.map((item) => (
                  <div
                    key={item.id}
                    title={item.name}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white p-1.5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 sm:h-12 sm:w-12"
                  >
                    <img
                      src={item.logoUrl}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap gap-6 text-sm font-semibold text-white/80">
            <a href="#sop" className="hover:text-[#00AA13]">
              SOP Kerja
            </a>
            <a href="#alat" className="hover:text-[#00AA13]">
              Panduan Alat
            </a>
            <a href="#bahaya" className="hover:text-[#00AA13]">
              Bahaya Kerja
            </a>
            <a href="#apd" className="hover:text-[#00AA13]">
              APD
            </a>
            <a href="#checklist" className="hover:text-[#00AA13]">
              Checklist
            </a>
            <a href="#kuis" className="hover:text-[#00AA13]">
              Kuis K3
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-wrap justify-between gap-4 text-xs text-white/50">
          <span>Media edukasi K3 untuk pekerja cuci motor dan mobil.</span>
          <span>
            Materi bersifat edukasi umum. Selalu terapkan SOP tempat kerja,
            label bahan, manual alat, dan ketentuan K3 yang berlaku.
          </span>
        </div>
      </div>
    </footer>
  );
}
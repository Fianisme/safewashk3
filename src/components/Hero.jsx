import Navbar from "./Navbar";
import { institutionLogos } from "../data/k3Data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0B0E11] pt-24 pb-20"
    >
      <Navbar />

      <img
        src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1920&q=80"
        alt="Operator mencuci sepeda motor dengan tekanan tinggi"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090C10] via-transparent to-black/50" />

      <div className="relative z-10 mx-auto w-[92%] max-w-[1180px]">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center md:mx-0 md:items-start md:text-left">
          <div className="mb-7 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 md:justify-start">
            {institutionLogos.map((item) => (
              <img
                key={item.id}
                src={item.logoUrl}
                alt={item.name}
                title={item.name}
                className="h-12 w-12 rounded-2xl bg-white object-contain p-1.5 shadow-md transition-transform duration-200 hover:scale-105 sm:h-14 sm:w-14"
              />
            ))}
          </div>

          <h1 className="text-5xl font-extrabold leading-[1.04] tracking-[-0.04em] text-white sm:text-6xl md:text-7xl">
            Kerja Aman,
            <br />
            <span className="text-[#00AA13]">Wash Smart.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg md:mx-0">
            Panduan praktis keselamatan kerja untuk operator cuci motor dan mobil.
            Pahami urutan SOP, kendalikan tekanan alat, dan cegah kecelakaan
            sebelum mulai bekerja.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a
              href="#sop"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#00AA13] px-7 py-4 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#008F10]"
            >
              <span>Pelajari SOP Kerja</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>

            <a
              href="#checklist"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#101820] transition-all hover:-translate-y-0.5 hover:bg-gray-100"
            >
              <span>Cek Kesiapan Shift</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
import { apdData } from "../data/k3Data";

export default function ApdSection() {
  return (
    <section id="apd" className="bg-white py-24 text-[#101820]">
      <div className="mx-auto w-[92%] max-w-[1180px]">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold tracking-widest text-[#00AA13] uppercase">
            04 / Alat Pelindung Diri
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.12] tracking-[-0.035em] sm:text-4xl md:text-5xl">
            Lindungi diri sebelum mulai bekerja
          </h2>
          <p className="mt-4 text-base text-[#586470]">
            Gunakan perlengkapan pelindung berikut sesuai hasil penilaian risiko
            di tempat pencucian kendaraan.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="relative min-h-[380px] overflow-hidden rounded-[32px] bg-[#101820] lg:col-span-5 lg:min-h-full">
            <img
              src="https://prodiaohi.sgp1.digitaloceanspaces.com/app/assets/2024/01/30195326/Budayakan-K3-untuk-Sehat-dan-Selamat-dalam-Bekerja.webp"
              alt="Perlengkapan pelindung diri untuk pencucian kendaraan"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-85 transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#090C10]/95 via-[#090C10]/30 to-transparent" />


            <div className="absolute bottom-0 left-0 right-0 z-10 p-6 text-white sm:p-8">
              <p className="text-xs font-extrabold tracking-wider text-[#4ADE80] uppercase">
                4 Lapis Proteksi
              </p>
              <h3 className="mt-1.5 text-xl font-extrabold leading-snug tracking-[-0.02em] sm:text-2xl">
                Cegah risiko terpeleset, iritasi kimia, dan cedera tekanan air.
              </h3>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {apdData.map((item) => (
              <article
                key={item.id}
                className="group relative flex min-h-[200px] overflow-hidden rounded-[28px] border border-white/10 bg-[#101820] text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00AA13]/60"
              >
                <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <span className="block text-[11px] font-extrabold tracking-wider text-[#4ADE80] uppercase">
                      {item.zone}
                    </span>
                    <h3 className="mt-1 text-base font-extrabold leading-snug tracking-[-0.02em] text-white sm:text-lg">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>
                <div className="relative w-28 shrink-0 overflow-hidden sm:w-32">
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ objectPosition: item.imagePosition || "center" }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#101820] to-transparent"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
import { useState } from "react";
import { hazardsData } from "../data/k3Data";

const categories = [
  { key: "all", label: "Semua Aktivitas (5)" },
  { key: "tekanan", label: "Tekanan & Listrik" },
  { key: "lingkungan", label: "Area Basah & Kimia" },
  { key: "ergonomi", label: "Ergonomi" },
];

export default function HazardSection() {
  const [filter, setFilter] = useState("all");

  const filteredRows =
    filter === "all"
      ? hazardsData
      : hazardsData.filter((item) => item.category === filter);

  return (
    <section id="bahaya" className="bg-[#F5F7F9] py-24 text-[#101820]">
      <div className="mx-auto w-[92%] max-w-[1180px]">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold tracking-widest text-[#00AA13] uppercase">
            03 / Identifikasi Bahaya
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.12] tracking-[-0.035em] sm:text-4xl md:text-5xl">
            Bahaya bisa dicegah sejak awal
          </h2>
          <p className="mt-4 text-base text-[#586470]">
            Filter kategori aktivitas di bawah ini untuk melihat potensi bahaya
            spesifik beserta langkah pengendaliannya.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setFilter(cat.key)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                filter === cat.key
                  ? "bg-[#101820] text-white"
                  : "border border-[#E2E8EE] bg-white text-[#586470] hover:border-[#101820] hover:text-[#101820]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-4 md:hidden">
          {filteredRows.map((row) => (
            <article
              key={row.id}
              className="rounded-[24px] border border-[#E2E8EE] bg-white p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E2E8EE] pb-3.5">
                <h3 className="text-base font-extrabold leading-snug text-[#101820]">
                  {row.activity}
                </h3>
                <span
                  className={`inline-block shrink-0 rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wide ${
                    row.riskLevel === "high"
                      ? "bg-red-600 text-white"
                      : "bg-[#FACC15] text-[#101820]"
                  }`}
                >
                  {row.riskLabel}
                </span>
              </div>

              <div className="mt-3.5">
                <span className="block text-[11px] font-extrabold tracking-wider text-[#586470] uppercase">
                  Potensi Bahaya
                </span>
                <p className="mt-1 text-sm leading-relaxed text-[#101820]">
                  {row.hazard}
                </p>
              </div>

              <div className="mt-4 rounded-2xl bg-[#E6F7E8]/75 p-4">
                <span className="block text-[11px] font-extrabold tracking-wider text-[#00880F] uppercase">
                  Tindakan Pengendalian
                </span>
                <p className="mt-1 text-sm font-medium leading-relaxed text-[#101820]">
                  {row.control}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 hidden overflow-hidden rounded-[28px] border border-[#E2E8EE] bg-white md:block">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#101820] text-xs font-bold tracking-wider text-white uppercase">
                  <th className="w-1/4 px-6 py-5">Aktivitas</th>
                  <th className="w-1/3 px-6 py-5">Potensi Bahaya</th>
                  <th className="px-6 py-5">Tindakan Pengendalian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8EE]">
                {filteredRows.map((row) => (
                  <tr key={row.id}>
                    <td className="px-6 py-5 align-top">
                      <strong className="block text-base font-bold text-[#101820]">
                        {row.activity}
                      </strong>
                      <span
                        className={`mt-1.5 inline-block rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wide ${
                          row.riskLevel === "high"
                            ? "bg-red-600 text-white"
                            : "bg-[#FACC15] text-[#101820]"
                        }`}
                      >
                        {row.riskLabel}
                      </span>
                    </td>
                    <td className="px-6 py-5 align-top text-[#101820]">
                      {row.hazard}
                    </td>
                    <td className="px-6 py-5 align-top text-[#586470]">
                      {row.control}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div
          role="alert"
          className="mt-8 flex flex-col items-center rounded-[28px] bg-[#FACC15] p-8 text-center text-[#101820] sm:p-10"
        >
          <svg
            className="h-12 w-12 text-[#101820] sm:h-14 sm:w-14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>

          <h3 className="mt-4 text-lg font-extrabold tracking-tight text-[#101820] uppercase sm:text-xl">
            Peringatan Kritis K3
          </h3>

          <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-[#101820]/90 sm:text-base">
            <strong className="font-extrabold text-[#101820]">Ingat:</strong>{" "}
            Jika menemukan kabel terkelupas, kebocoran, selang retak, bau
            terbakar, atau alat bekerja tidak normal,{" "}
            <strong className="font-extrabold text-[#101820]">
              hentikan penggunaan segera
            </strong>{" "}
            dan laporkan kepada penanggung jawab. Jangan memperbaiki instalasi
            listrik sendiri.
          </p>
        </div>
      </div>
    </section>
  );
}
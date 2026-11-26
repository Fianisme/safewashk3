import { useState } from "react";
import { checklistItems } from "../data/k3Data";

export default function ChecklistSection() {
  const [checked, setChecked] = useState(
    Array(checklistItems.length).fill(false)
  );

  const toggleItem = (idx) => {
    setChecked((prev) => prev.map((val, i) => (i === idx ? !val : val)));
  };

  const resetAll = () => {
    setChecked(Array(checklistItems.length).fill(false));
  };

  const doneCount = checked.filter(Boolean).length;
  const total = checklistItems.length;
  const isReady = doneCount === total;
  const percentage = (doneCount / total) * 100;

  return (
    <section id="checklist" className="bg-[#F5F7F9] py-24 text-[#101820]">
      <div className="mx-auto w-[92%] max-w-[1180px]">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold tracking-widest text-[#00AA13] uppercase">
            05 / Checklist Harian
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.12] tracking-[-0.035em] sm:text-4xl md:text-5xl">
            Sudah siap bekerja dengan aman?
          </h2>
          <p className="mt-4 text-base text-[#586470]">
            Centang setiap poin pemeriksaan sebelum memulai pekerjaan sebagai
            pengingat kesiapan harian.
          </p>
        </div>

        <div className="mt-10 rounded-[32px] border border-[#E2E8EE] bg-white p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-base font-extrabold">
                {doneCount} dari {total} pemeriksaan selesai
              </span>
              <span
                className={`rounded-full px-4 py-1 text-xs font-extrabold ${
                  isReady
                    ? "bg-[#00AA13] text-white"
                    : "bg-[#F5F7F9] text-[#586470]"
                }`}
              >
                {isReady ? "Siap Bekerja Aman" : "Belum Lengkap"}
              </span>
            </div>

            <button
              type="button"
              onClick={resetAll}
              className="rounded-full border border-[#E2E8EE] px-5 py-2 text-xs font-bold text-[#101820] transition hover:border-[#101820] hover:bg-[#F5F7F9]"
            >
              Reset Checklist
            </button>
          </div>

          <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-[#F5F7F9]">
            <div
              style={{ width: `${percentage}%` }}
              className="h-full rounded-full bg-[#00AA13] transition-all duration-300"
            />
          </div>

          <div className="mt-6 space-y-3">
            {checklistItems.map((text, idx) => (
              <label
                key={idx}
                className={`flex cursor-pointer items-start gap-4 rounded-2xl p-4 transition ${
                  checked[idx]
                    ? "bg-[#E6F7E8] text-[#00880F]"
                    : "bg-[#F5F7F9] text-[#101820] hover:bg-[#EBEFF3]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked[idx]}
                  onChange={() => toggleItem(idx)}
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#00AA13]"
                />
                <span
                  className={`text-sm font-medium sm:text-base ${
                    checked[idx] ? "line-through" : ""
                  }`}
                >
                  {text}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
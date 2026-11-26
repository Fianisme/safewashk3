import { useEffect, useState } from "react";
import { quizQuestions } from "../data/k3Data";

const optionLabels = ["A", "B", "C"];

function shuffleQuestions(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function QuizSection() {
  const [questions, setQuestions] = useState(() =>
    shuffleQuestions(quizQuestions)
  );
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [warning, setWarning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [animatedPercent, setAnimatedPercent] = useState(0);

  const totalQuestions = questions.length;
  const current = questions[index];
  const isCorrect = selected === current.correct;
  const accuracy = Math.round((score / totalQuestions) * 100);

  useEffect(() => {
    if (!isFinished) {
      setAnimatedPercent(0);
      return;
    }

    let currentVal = 0;
    const duration = 950;
    const intervalMs = 16;
    const step = accuracy / (duration / intervalMs);

    const timer = setInterval(() => {
      currentVal += step;
      if (currentVal >= accuracy) {
        setAnimatedPercent(accuracy);
        clearInterval(timer);
      } else {
        setAnimatedPercent(Math.round(currentVal));
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isFinished, accuracy]);

  const handleCheck = () => {
    if (selected === null) {
      setWarning(true);
      return;
    }
    setWarning(false);
    if (!submitted) {
      setSubmitted(true);
      if (selected === current.correct) {
        setScore((s) => s + 1);
      }
    }
  };

  const handleNext = () => {
    if (index < totalQuestions - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
      setSubmitted(false);
      setWarning(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setQuestions(shuffleQuestions(quizQuestions));
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setScore(0);
    setWarning(false);
    setIsFinished(false);
    setAnimatedPercent(0);
  };

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (animatedPercent / 100) * circumference;

  const getResultTier = () => {
    if (accuracy >= 80) {
      return {
        ringColor: "#00AA13",
        badgeBg: "bg-[#E6F7E8] text-[#00880F]",
        title: "Sangat Paham K3!",
        message:
          "Pemahaman prosedur keselamatanmu sudah kuat. Pertahankan disiplin inspeksi alat dan APD di setiap shift.",
      };
    }
    if (accuracy >= 50) {
      return {
        ringColor: "#F59E0B",
        badgeBg: "bg-amber-100 text-amber-800",
        title: "Cukup Paham",
        message:
          "Sebagian besar prinsip dasar sudah dikuasai, namun perhatikan kembali detail penanganan listrik dan tekanan tinggi.",
      };
    }
    return {
      ringColor: "#EF4444",
      badgeBg: "bg-red-100 text-red-800",
      title: "Perlu Review SOP",
      message:
        "Sebaiknya pelajari ulang urutan 5 langkah SOP dan tabel pengendalian bahaya sebelum mulai mengoperasikan alat.",
    };
  };

  const tier = getResultTier();
  const progressPercent =
    ((index + (submitted ? 1 : 0)) / totalQuestions) * 100;

  return (
    <section id="kuis" className="bg-[#090C10] py-24">
      <div className="mx-auto w-[92%] max-w-[1180px]">
        <div className="grid items-center gap-10 rounded-[36px] bg-[#00AA13] p-8 text-white sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-extrabold tracking-widest text-white/85 uppercase">
              06 / Uji Pemahaman
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.1] tracking-[-0.035em] sm:text-4xl">
              Seberapa paham kamu tentang K3?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
              Jawab 10 pertanyaan singkat berikut untuk menguji pemahaman prinsip
              kerja aman di area pencucian kendaraan.
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#101820] px-5 py-2.5 text-sm font-bold text-white">
              <span>Skor Pemahaman:</span>
              <span className="text-[#4ADE80]">
                {score} / {totalQuestions}
              </span>
            </div>
          </div>

          <div className="rounded-[26px] bg-white p-7 text-[#101820] sm:p-8 lg:col-span-7">
            {!isFinished ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-extrabold tracking-wider text-[#00AA13] uppercase">
                    Pertanyaan {index + 1} dari {totalQuestions}
                  </span>
                  <span className="text-xs font-bold text-[#586470]">
                    {Math.round(progressPercent)}% Selesai
                  </span>
                </div>

                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#F5F7F9]">
                  <div
                    style={{ width: `${progressPercent}%` }}
                    className="h-full rounded-full bg-[#00AA13] transition-all duration-300"
                  />
                </div>

                <h3 className="mt-5 text-lg font-extrabold leading-snug sm:text-xl">
                  {current.question}
                </h3>

                <div className="mt-5 space-y-2.5">
                  {current.options.map((opt, idx) => {
                    let optionStyle =
                      "border-transparent bg-[#F5F7F9] hover:border-[#00AA13]/40";

                    if (submitted) {
                      if (idx === current.correct) {
                        optionStyle =
                          "border-[#00AA13] bg-[#E6F7E8] text-[#00880F]";
                      } else if (idx === selected) {
                        optionStyle =
                          "border-red-500 bg-red-50 text-red-900";
                      } else {
                        optionStyle =
                          "border-transparent bg-[#F5F7F9] opacity-60";
                      }
                    } else if (selected === idx) {
                      optionStyle = "border-[#00AA13] bg-[#E6F7E8]";
                    }

                    return (
                      <label
                        key={idx}
                        className={`flex cursor-pointer items-center gap-3.5 rounded-2xl border-2 p-4 text-sm font-medium transition ${optionStyle}`}
                      >
                        <input
                          type="radio"
                          name="k3_quiz"
                          checked={selected === idx}
                          disabled={submitted}
                          onChange={() => {
                            setSelected(idx);
                            setWarning(false);
                          }}
                          className="sr-only"
                        />
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition ${
                            selected === idx ||
                            (submitted && idx === current.correct)
                              ? "bg-[#00AA13] text-white"
                              : "bg-white text-[#101820]"
                          }`}
                        >
                          {optionLabels[idx]}
                        </span>
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {!submitted ? (
                    <button
                      type="button"
                      onClick={handleCheck}
                      className="rounded-full bg-[#00AA13] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#00880F]"
                    >
                      Periksa Jawaban
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="rounded-full bg-[#101820] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#22303E]"
                    >
                      {index < totalQuestions - 1
                        ? "Pertanyaan Berikutnya →"
                        : "Lihat Hasil Akhir →"}
                    </button>
                  )}
                </div>

                {warning && (
                  <div className="mt-4 rounded-2xl bg-amber-100 p-4 text-sm font-semibold text-amber-900">
                    Pilih salah satu jawaban terlebih dahulu.
                  </div>
                )}

                {submitted && (
                  <div
                    className={`mt-4 rounded-2xl p-4 text-sm font-semibold ${
                      isCorrect
                        ? "bg-[#E6F7E8] text-[#00880F]"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {isCorrect
                      ? `Benar! ${current.explanation}`
                      : `Belum tepat. ${current.explanation}`}
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center py-4 text-center">
                <span
                  className={`rounded-full px-4 py-1.5 text-xs font-extrabold tracking-wide uppercase ${tier.badgeBg}`}
                >
                  Hasil Evaluasi K3
                </span>

                <div className="relative mt-6 flex h-36 w-36 items-center justify-center">
                  <svg
                    className="h-full w-full -rotate-90 transform"
                    viewBox="0 0 132 132"
                  >
                    <circle
                      cx="66"
                      cy="66"
                      r={radius}
                      fill="transparent"
                      stroke="#F5F7F9"
                      strokeWidth="12"
                    />
                    <circle
                      cx="66"
                      cy="66"
                      r={radius}
                      fill="transparent"
                      stroke={tier.ringColor}
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-all duration-150 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-extrabold tracking-tight text-[#101820]">
                      {animatedPercent}%
                    </span>
                    <span className="text-[11px] font-bold text-[#586470] uppercase">
                      Ketepatan
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 text-2xl font-extrabold tracking-[-0.02em] text-[#101820]">
                  {tier.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#586470]">
                  {tier.message}
                </p>

                <div className="mt-6 grid w-full max-w-sm grid-cols-3 gap-2.5">
                  <div className="rounded-2xl bg-[#E6F7E8] p-3">
                    <span className="block text-lg font-extrabold text-[#00880F]">
                      {score}
                    </span>
                    <span className="text-xs font-semibold text-[#00880F]/80">
                      Benar
                    </span>
                  </div>
                  <div className="rounded-2xl bg-red-50 p-3">
                    <span className="block text-lg font-extrabold text-red-700">
                      {totalQuestions - score}
                    </span>
                    <span className="text-xs font-semibold text-red-700/80">
                      Salah
                    </span>
                  </div>
                  <div className="rounded-2xl bg-[#F5F7F9] p-3">
                    <span className="block text-lg font-extrabold text-[#101820]">
                      {totalQuestions}
                    </span>
                    <span className="text-xs font-semibold text-[#586470]">
                      Total Soal
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="rounded-full bg-[#00AA13] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#00880F]"
                  >
                    Ulangi Kuis
                  </button>
                  <a
                    href="#sop"
                    className="rounded-full bg-[#101820] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#22303E]"
                  >
                    Baca Ulang SOP
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
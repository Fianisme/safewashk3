import { useRef, useState } from "react";
import { sopSteps } from "../data/k3Data";

export default function SopCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [lockNotice, setLockNotice] = useState(false);
  const touchStartX = useRef(null);

  const [openMobileIdx, setOpenMobileIdx] = useState(0);

  const total = sopSteps.length;

  const triggerShake = () => {
    setIsShaking(false);
    setLockNotice(true);
    requestAnimationFrame(() => {
      setIsShaking(true);
    });

    clearTimeout(window.__sopShakeTimer);
    window.__sopShakeTimer = setTimeout(() => {
      setIsShaking(false);
      setLockNotice(false);
    }, 1600);
  };

  const handlePrev = () => {
    if (activeIndex === 0) {
      triggerShake();
      return;
    }
    setLockNotice(false);
    setActiveIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    setLockNotice(false);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelectIndex = (targetIdx) => {
    if (activeIndex === 0 && targetIdx === total - 1) {
      triggerShake();
      return;
    }
    setLockNotice(false);
    setActiveIndex(targetIdx);
  };

  const getCircularOffset = (index) => {
    let diff = index - activeIndex;
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 45) return;
    if (deltaX > 0) {
      handlePrev();
    } else {
      handleNext();
    }
  };

  const toggleMobileItem = (idx) => {
    setOpenMobileIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="sop"
      className="relative overflow-hidden bg-[#090C10] py-20 text-white select-none md:py-24"
    >
      <style>{`
        @keyframes sopHeadShake {
          0% { transform: translateX(0) rotate(0deg); }
          15% { transform: translateX(-14px) rotate(-1.2deg); }
          30% { transform: translateX(12px) rotate(1deg); }
          45% { transform: translateX(-10px) rotate(-0.8deg); }
          60% { transform: translateX(8px) rotate(0.6deg); }
          75% { transform: translateX(-4px) rotate(-0.3deg); }
          100% { transform: translateX(0) rotate(0deg); }
        }
        .animate-sop-shake {
          animation: sopHeadShake 0.52s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }
        .sop-stage {
          --card-w: 720px;
          --step-x: 702px;
        }
        @media (min-width: 1024px) {
          .sop-stage {
            --card-w: 920px;
            --step-x: 894px;
          }
        }
        @media (min-width: 1280px) {
          .sop-stage {
            --card-w: 1020px;
            --step-x: 990px;
          }
        }
      `}</style>

      <div className="mx-auto w-[90%] max-w-[1180px] text-center">
        <h2 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl md:text-5xl">
          Ikuti 5 langkah kerja yang aman
        </h2>
        <p className="mx-auto mt-3.5 max-w-2xl text-sm text-white/65 sm:text-base">
          Gunakan urutan berikut sebagai panduan utama di area pencucian. Selalu
          sesuaikan dengan SOP tempat kerja dan buku manual peralatan.
        </p>
      </div>

      <div className="mx-auto mt-10 w-[90%] max-w-lg space-y-3.5 md:hidden">
        {sopSteps.map((step, idx) => {
          const isOpen = openMobileIdx === idx;
          return (
            <div
              key={step.id}
              style={{ backgroundColor: step.bg }}
              className="overflow-hidden rounded-[32px] text-white transition-all duration-300"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleMobileItem(idx)}
                className="flex w-full items-center justify-between px-7 py-5 text-left"
              >
                <span className="text-lg font-extrabold tracking-[-0.02em] sm:text-xl">
                  {step.title}
                </span>

                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <div
                className={`grid transition-all duration-300 ease-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-7 pb-7 pt-1">
                    <p className="text-sm leading-relaxed text-white/95">
                      {step.description}
                    </p>

                    <div className="mt-5 space-y-2.5 border-t border-white/25 pt-4">
                      {step.highlights.map((point, pIdx) => (
                        <div
                          key={pIdx}
                          className="flex items-start gap-2.5 text-xs font-medium text-white/95"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="mt-0.5 shrink-0"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hidden md:block">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="sop-stage relative mt-14 h-[490px] w-full"
        >
          <button
            type="button"
            aria-label="Langkah Sebelumnya"
            onClick={handlePrev}
            className="absolute left-8 top-1/2 z-30 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/80"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Langkah Berikutnya"
            onClick={handleNext}
            className="absolute right-8 top-1/2 z-30 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/80"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {sopSteps.map((step, idx) => {
            const offset = getCircularOffset(idx);
            const isCenter = offset === 0;
            const isAdjacent = Math.abs(offset) === 1;

            const scaleValue = isCenter ? 1 : isAdjacent ? 0.88 : 0.78;
            const opacityValue = isCenter ? 1 : isAdjacent ? 0.42 : 0;

            return (
              <div
                key={step.id}
                onClick={() => {
                  if (offset === -1) handlePrev();
                  if (offset === 1) handleNext();
                }}
                style={{
                  width: "var(--card-w)",
                  opacity: opacityValue,
                  transform: `translate3d(calc(-50% + ${offset} * var(--step-x)), 0, 0) scale(${scaleValue})`,
                  zIndex: isCenter ? 20 : isAdjacent ? 10 : 0,
                  pointerEvents: isCenter || isAdjacent ? "auto" : "none",
                }}
                className={`absolute left-1/2 top-0 h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isAdjacent ? "cursor-pointer brightness-75 hover:opacity-60" : ""
                }`}
              >
                <article
                  style={{ backgroundColor: step.bg }}
                  className={`flex h-full w-full flex-col justify-between rounded-[40px] p-12 text-white shadow-2xl lg:p-14 ${
                    isCenter && isShaking ? "animate-sop-shake" : ""
                  }`}
                >
                  <div>
                    <span className="inline-block rounded-full bg-black/20 px-4 py-1.5 text-xs font-extrabold tracking-widest uppercase">
                      Langkah {step.number} / 05
                    </span>

                    <h3 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] lg:text-5xl">
                      {step.title}
                    </h3>

                    <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/95 lg:text-xl">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/25 pt-6">
                    {step.highlights.map((point, pIdx) => (
                      <div
                        key={pIdx}
                        className="flex items-start gap-3 text-sm font-medium text-white/95 lg:text-base"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="mt-0.5 shrink-0"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex h-7 items-center justify-center">
          <span
            className={`rounded-full border border-amber-400/30 bg-amber-500/15 px-4 py-1 text-xs font-semibold text-amber-300 transition-all duration-300 ${
              lockNotice
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-1 opacity-0"
            }`}
          >
            Mulai dari Langkah 01 (Persiapan) terlebih dahulu sebelum ke Penutupan
          </span>
        </div>

        <div className="mt-3 flex items-center justify-center gap-2.5">
          {sopSteps.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              aria-label={`Pilih langkah ${step.title}`}
              onClick={() => handleSelectIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === idx
                  ? "w-9 bg-[#00AA13]"
                  : "w-2.5 bg-white/25 hover:bg-white/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
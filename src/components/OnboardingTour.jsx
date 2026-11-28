import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";

const STORAGE_KEY = "safewash_k3_tour_done";

const TOUR_STEPS = [
  {
    selector: '[data-tour="start"], header a[href="#sop"], header button, #sop',
    badge: "Langkah 1 dari 3",
    title: "Mulai Pelajari SOP",
    description:
      "Klik tombol ini untuk langsung masuk ke alur kerja pencucian kendaraan yang aman step-by-step.",
    scrollOffset: -140,
  },
  {
    selector: '[data-tour="checklist"], #checklist',
    badge: "Langkah 2 dari 3",
    title: "Checklist Kesiapan Kerja",
    description:
      "Centang daftar inspeksi peralatan dan kelengkapan APD sebelum mulai menyalakan mesin.",
    scrollOffset: -110,
  },
  {
    selector: '[data-tour="kuis"], #kuis',
    badge: "Langkah 3 dari 3",
    title: "Uji Pemahaman K3",
    description:
      "Kerjakan kuis singkat di bagian ini untuk mengukur seberapa siap kamu menerapkan prosedur K3.",
    scrollOffset: -110,
  },
];

export default function OnboardingTour() {
  const lenis = useLenis();
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [spotlight, setSpotlight] = useState(null);

  useEffect(() => {
    try {
      const done = localStorage.getItem(STORAGE_KEY);
      if (!done) {
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 700);
        return () => clearTimeout(timer);
      }
    } catch {
      // Abaikan jika storage diblokir browser
    }
  }, []);

  const currentStep = TOUR_STEPS[stepIndex];

  const updateSpotlightRect = useCallback(() => {
    if (!isOpen || !currentStep) return;
    const el = document.querySelector(currentStep.selector);
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const pad = 8;

    setSpotlight({
      top: Math.max(8, rect.top - pad),
      left: Math.max(8, rect.left - pad),
      width: Math.min(window.innerWidth - 16, rect.width + pad * 2),
      height: Math.min(window.innerHeight - 16, rect.height + pad * 2),
    });
  }, [isOpen, currentStep]);

  useEffect(() => {
    if (!isOpen || !currentStep) return;

    const el = document.querySelector(currentStep.selector);
    if (!el) return;

    if (lenis) {
      lenis.scrollTo(el, {
        offset: currentStep.scrollOffset,
        duration: 0.85,
      });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    let rafId;
    const startTime = performance.now();
    const trackFrame = (now) => {
      updateSpotlightRect();
      if (now - startTime < 950) {
        rafId = requestAnimationFrame(trackFrame);
      }
    };
    rafId = requestAnimationFrame(trackFrame);

    window.addEventListener("resize", updateSpotlightRect);
    window.addEventListener("scroll", updateSpotlightRect, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateSpotlightRect);
      window.removeEventListener("scroll", updateSpotlightRect);
    };
  }, [isOpen, stepIndex, currentStep, lenis, updateSpotlightRect]);

  const finishTour = (scrollToTop = false) => {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Abaikan
    }
    setIsOpen(false);
    setStepIndex(0);
    if (scrollToTop && lenis) {
      lenis.scrollTo(0, { duration: 0.8 });
    }
  };

  const handleNext = () => {
    if (stepIndex < TOUR_STEPS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      finishTour(true);
    }
  };

  const getBubbleStyle = () => {
    if (!spotlight || typeof window === "undefined") {
      return { bottom: 24, left: 16 };
    }

    const bubbleWidth = Math.min(340, window.innerWidth - 32);
    const spaceBelow = window.innerHeight - (spotlight.top + spotlight.height);
    const spaceAbove = spotlight.top;

    const clampedLeft = Math.max(
      16,
      Math.min(
        spotlight.left + spotlight.width / 2 - bubbleWidth / 2,
        window.innerWidth - bubbleWidth - 16
      )
    );

    if (spaceBelow >= 210) {
      return {
        top: spotlight.top + spotlight.height + 16,
        left: clampedLeft,
        width: bubbleWidth,
      };
    }

    if (spaceAbove >= 210) {
      return {
        bottom: window.innerHeight - spotlight.top + 16,
        left: clampedLeft,
        width: bubbleWidth,
      };
    }

    return {
      bottom: 24,
      left: (window.innerWidth - bubbleWidth) / 2,
      width: bubbleWidth,
    };
  };

  return (
    <AnimatePresence>
      {isOpen && spotlight && (
        <div className="fixed inset-0 z-[55]">
          <div
            onClick={() => finishTour(false)}
            className="fixed inset-0 cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              top: spotlight.top,
              left: spotlight.left,
              width: spotlight.width,
              height: spotlight.height,
            }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            style={{
              boxShadow: "0 0 0 9999px rgba(9, 12, 16, 0.78)",
            }}
            className="pointer-events-none fixed rounded-2xl border-2 border-[#4ADE80]"
          >
            <span className="absolute -inset-1 animate-ping rounded-2xl border border-[#4ADE80]/40 [animation-duration:2.2s]" />
          </motion.div>

          <motion.div
            key={stepIndex}
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            style={getBubbleStyle()}
            className="fixed z-10 rounded-[24px] border border-white/15 bg-[#101820] p-5 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#00AA13]/20 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-[#4ADE80] uppercase">
                {currentStep.badge}
              </span>
              <button
                type="button"
                onClick={() => finishTour(false)}
                className="cursor-pointer text-xs font-semibold text-white/55 transition-colors hover:text-white"
              >
                Lewati
              </button>
            </div>

            <h4 className="mt-3 text-base font-extrabold tracking-[-0.02em] text-white">
              {currentStep.title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-white/75">
              {currentStep.description}
            </p>

            <div className="mt-4 flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5">
                {TOUR_STEPS.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === stepIndex
                        ? "w-5 bg-[#4ADE80]"
                        : "w-1.5 bg-white/25"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="cursor-pointer rounded-xl bg-[#00AA13] px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#009410]"
              >
                {stepIndex === TOUR_STEPS.length - 1 ? "Mulai Jelajahi" : "Lanjut"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
import { useEffect, useRef, useState } from "react";
import { toolsData } from "../data/k3Data";

function ToolIcon({ type }) {
  switch (type) {
    case "spray":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 4h6v6" />
          <path d="M20 4L9 15" />
          <path d="M4 14l6 6" />
          <path d="M3 21l3-3" />
        </svg>
      );
    case "bottle":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 3h6v4H9z" />
          <path d="M7 7h10l1 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L7 7z" />
          <path d="M12 11v6" />
        </svg>
      );
    case "wind":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
        </svg>
      );
    default:
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="6" width="18" height="12" rx="3" />
          <line x1="7" y1="10" x2="7" y2="14" />
          <line x1="12" y1="10" x2="12" y2="14" />
          <line x1="17" y1="10" x2="17" y2="14" />
        </svg>
      );
  }
}

function ToolCardItem({ tool, index }) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.15,
        rootMargin: "-90px 0px -90px 0px",
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const isEven = index % 2 === 0;
  const hiddenPosition = isEven ? "-translate-x-16" : "translate-x-16";
  const staggerDelay = isVisible
    ? isEven
      ? "md:delay-0"
      : "md:delay-[250ms]"
    : "delay-0";

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-700 ease-out ${staggerDelay} ${
        isVisible ? "translate-x-0 opacity-100" : `${hiddenPosition} opacity-0`
      }`}
    >
      <article className="h-full rounded-[28px] bg-[#F5F7F9] p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-[#EBEFF3]">
        <div className="flex items-center justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#00AA13] text-white">
            <ToolIcon type={tool.icon} />
          </div>
          <span className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#101820]">
            {tool.badge}
          </span>
        </div>

        <h3 className="mt-6 text-xl font-extrabold tracking-[-0.02em]">
          {tool.title}
        </h3>
        <p className="mt-2 text-sm text-[#586470]">{tool.subtitle}</p>

        <ul className="mt-5 space-y-2.5">
          {tool.points.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-[#101820]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#00AA13"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-0.5 shrink-0"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

export default function ToolsBento() {
  return (
    <section id="alat" className="overflow-x-hidden bg-white py-24 text-[#101820]">
      <div className="mx-auto w-[92%] max-w-[1180px]">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold tracking-widest text-[#00AA13] uppercase">
            02 / Panduan Peralatan
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.12] tracking-[-0.035em] sm:text-4xl md:text-5xl">
            Kenali alat, pahami cara amannya
          </h2>
          <p className="mt-4 text-base text-[#586470]">
            Lakukan inspeksi visual sebelum menyalakan mesin. Jangan
            mengoperasikan peralatan yang rusak atau menunjukkan tanda tidak
            normal.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {toolsData.map((tool, index) => (
            <ToolCardItem key={tool.id} tool={tool} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
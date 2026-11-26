import { useEffect, useState } from "react";
import Logo from "./Logo";

const navItems = [
  { label: "SOP Kerja", href: "#sop" },
  { label: "Panduan Alat", href: "#alat" },
  { label: "Risiko", href: "#bahaya" },
  { label: "APD", href: "#apd" },
  { label: "Checklist", href: "#checklist" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 0);

      const triggerPoint = window.innerHeight * 0.35;
      let current = "";

      for (const item of navItems) {
        const section = document.querySelector(item.href);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= triggerPoint) {
            current = item.href;
          }
        }
      }

      const isAtBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24;
      if (isAtBottom) {
        current = navItems[navItems.length - 1].href;
      }

      setActiveHref(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 border-b border-white/10 bg-[#090C10]/95 backdrop-blur-md transition-opacity duration-300 ease-in-out ${
          isScrolled || open ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`mx-auto flex w-[92%] max-w-[1180px] items-center justify-between transition-all duration-300 ${
          isScrolled ? "h-20" : "h-24"
        }`}
      >
        <a
          href="#home"
          aria-label="SafeWash Beranda"
          onClick={() => {
            setActiveHref("");
            setOpen(false);
          }}
        >
          <Logo variant="white" className="h-9 w-auto md:h-10" />
        </a>

        <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`relative py-2 transition-colors duration-200 ${
                  isActive ? "text-white" : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2.5px] rounded-full bg-[#00AA13] transition-all duration-300 ${
                    isActive ? "w-full opacity-100" : "w-0 opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label="Buka Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md md:hidden"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      <div
        className={`grid w-full overflow-hidden border-b border-white/10 bg-[#090C10]/98 text-white backdrop-blur-xl transition-all duration-300 ease-out md:hidden ${
          open
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] border-transparent opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav className="mx-auto flex w-[92%] flex-col divide-y divide-white/10 py-2 text-base font-semibold">
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveHref(item.href);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between py-4 transition-colors ${
                    isActive
                      ? "text-[#00AA13]"
                      : "text-white/85 hover:text-[#00AA13]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#00AA13]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
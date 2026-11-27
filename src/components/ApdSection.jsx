import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { apdData } from "../data/k3Data";

const cardVariants = {
  rest: {
    y: 0,
    scale: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    boxShadow: "0 0px 0px 0px rgba(0, 170, 19, 0)",
  },
  hover: {
    y: -6,
    scale: 1.015,
    borderColor: "rgba(0, 170, 19, 0.75)",
    boxShadow: "0 20px 36px -14px rgba(0, 170, 19, 0.32)",
    transition: {
      type: "spring",
      stiffness: 380,
      damping: 24,
    },
  },
};

const imageVariants = {
  rest: {
    scale: 1,
    x: 0,
  },
  hover: {
    scale: 1.12,
    x: -4,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const glowVariants = {
  rest: { opacity: 0 },
  hover: {
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const zoneVariants = {
  rest: { x: 0 },
  hover: {
    x: 4,
    transition: {
      type: "spring",
      stiffness: 420,
      damping: 26,
    },
  },
};

export default function ApdSection() {
  const sectionRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mediaQuery.matches);

    const handleChange = (e) => setIsDesktop(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const gridY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section
      id="apd"
      ref={sectionRef}
      className="overflow-hidden bg-white py-24 text-[#101820]"
    >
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
          {/* Kartu Utama Kiri (Masuk duluan + Parallax + Hover) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex lg:col-span-5"
          >
            <motion.div
              initial="rest"
              whileHover="hover"
              animate="rest"
              variants={{
                rest: { y: 0 },
                hover: {
                  y: -4,
                  transition: { type: "spring", stiffness: 320, damping: 26 },
                },
              }}
              className="relative min-h-[380px] w-full overflow-hidden rounded-[32px] bg-[#101820] lg:min-h-full"
            >
              <motion.div
                style={{ y: imgY, scale: 1.25 }}
                className="absolute inset-0 will-change-transform"
              >
                <motion.img
                  src="https://prodiaohi.sgp1.digitaloceanspaces.com/app/assets/2024/01/30195326/Budayakan-K3-untuk-Sehat-dan-Selamat-dalam-Bekerja.webp"
                  alt="Perlengkapan pelindung diri untuk pencucian kendaraan"
                  variants={{
                    rest: { scale: 1 },
                    hover: {
                      scale: 1.07,
                      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  className="h-full w-full object-cover object-center opacity-85"
                />
              </motion.div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#090C10]/95 via-[#090C10]/30 to-transparent" />

              <motion.div
                variants={{
                  rest: { y: 0 },
                  hover: {
                    y: -4,
                    transition: { type: "spring", stiffness: 350, damping: 25 },
                  },
                }}
                className="absolute bottom-0 left-0 right-0 z-10 p-6 text-white sm:p-8"
              >
                <p className="text-xs font-extrabold tracking-wider text-[#4ADE80] uppercase">
                  4 Lapis Proteksi
                </p>
                <h3 className="mt-1.5 text-xl font-extrabold leading-snug tracking-[-0.02em] sm:text-2xl">
                  Cegah risiko terpeleset, iritasi kimia, dan cedera tekanan air.
                </h3>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Grid 4 Kartu Bento APD (Masuk 1 per 1 + Hover Spring) */}
          <motion.div
            style={{ y: isDesktop ? gridY : 0 }}
            className="grid gap-4 will-change-transform sm:grid-cols-2 lg:col-span-7"
          >
            {apdData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <motion.article
                  initial="rest"
                  whileHover="hover"
                  whileTap={{ scale: 0.985 }}
                  animate="rest"
                  variants={cardVariants}
                  className="relative flex h-full min-h-[200px] overflow-hidden rounded-[28px] border border-white/10 bg-[#101820] text-white"
                >
                  <motion.div
                    aria-hidden="true"
                    variants={glowVariants}
                    className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full bg-[#00AA13]/20 blur-2xl"
                  />

                  <motion.span
                    aria-hidden="true"
                    variants={{
                      rest: { scaleY: 0, opacity: 0 },
                      hover: {
                        scaleY: 1,
                        opacity: 1,
                        transition: { duration: 0.28, ease: "easeOut" },
                      },
                    }}
                    className="absolute inset-y-6 left-0 w-1 origin-center rounded-r-full bg-[#4ADE80]"
                  />

                  <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <motion.span
                        variants={zoneVariants}
                        className="inline-block text-[11px] font-extrabold tracking-wider text-[#4ADE80] uppercase"
                      >
                        {item.zone}
                      </motion.span>
                      <h3 className="mt-1 text-base font-extrabold leading-snug tracking-[-0.02em] text-white sm:text-lg">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-white/75">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative w-28 shrink-0 overflow-hidden sm:w-32">
                    <motion.img
                      src={item.image}
                      alt={item.title}
                      variants={imageVariants}
                      style={{ objectPosition: item.imagePosition || "center" }}
                      className="h-full w-full object-cover will-change-transform"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#101820] to-transparent"
                    />
                  </div>
                </motion.article>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
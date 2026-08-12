"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { useTranslation } from "react-i18next";
import { HugeiconsIcon } from "@hugeicons/react";
import { Download04Icon, MouseScroll01Icon } from "@hugeicons/core-free-icons";
import { SocialLinks } from "@/components/ui/SocialLinks";

const orbs = [
  {
    className: "-left-32 top-10 h-96 w-96 bg-brand-400/30 dark:bg-brand-500/10",
    animate: { x: [0, 40, -10, 0], y: [0, 30, -20, 0], scale: [1, 1.1, 0.95, 1] },
    duration: 18,
  },
  {
    className: "-right-24 top-1/4 h-80 w-80 bg-brand-600/20 dark:bg-brand-400/10",
    animate: { x: [0, -30, 15, 0], y: [0, 40, -10, 0], scale: [1, 0.9, 1.05, 1] },
    duration: 22,
  },
  {
    className: "bottom-[-6rem] left-1/3 h-96 w-96 bg-brand-300/25 dark:bg-brand-600/10",
    animate: { x: [0, 20, -30, 0], y: [0, -25, 10, 0], scale: [1, 1.08, 0.96, 1] },
    duration: 20,
  },
];

const glyphs = [
  { text: "</>", top: "18%", left: "6%", duration: 7, delay: 0 },
  { text: "{ }", top: "78%", left: "8%", duration: 9, delay: 1 },
  { text: "const dev = true;", top: "12%", left: "58%", duration: 8, delay: 0.5 },
  { text: 'git commit -m "ship"', top: "84%", left: "54%", duration: 10, delay: 1.4 },
  { text: "npm run build", top: "46%", left: "84%", duration: 11, delay: 0.8 },
  { text: "() => {}", top: "58%", left: "2%", duration: 9, delay: 2 },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const photoReveal = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const, delay: 0.2 },
  },
};

export function Hero() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('fr') ? 'FR' : 'EN';
  const cvPath = `/cv/CV_Bryan_TCHAJIP_${currentLang}.pdf`;

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate flex flex-1 items-center overflow-hidden bg-background">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--color-brand-500)_1px,transparent_0)] bg-[size:32px_32px] opacity-[0.15] dark:opacity-[0.07]" />

          {orbs.map((orb, index) => (
            <motion.div
              key={index}
              className={`absolute rounded-full blur-3xl ${orb.className}`}
              animate={orb.animate}
              transition={{ duration: orb.duration, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}

          {glyphs.map((glyph) => (
            <motion.span
              key={glyph.text}
              className="absolute hidden select-none font-mono text-xs text-brand-600/40 sm:block sm:text-sm dark:text-brand-400/30"
              style={{ top: glyph.top, left: glyph.left }}
              animate={{ y: [0, -14, 0], opacity: [0.25, 0.6, 0.25] }}
              transition={{
                duration: glyph.duration,
                delay: glyph.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {glyph.text}
            </motion.span>
          ))}

          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-8 lg:py-24">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            <motion.p variants={item} className="text-accent">
              {t("hero.eyebrow")}
            </motion.p>
            <motion.h1 variants={item} className="mt-4">
              Bryan TCHAJIP
            </motion.h1>
            <motion.p
              variants={item}
              className="mx-auto mt-6 max-w-xl text-base text-foreground/70 sm:text-lg lg:mx-0"
            >
              {t("hero.descriptionBefore")}<span className="text-brand-600 font-mono">JavaScript</span>{t("hero.descriptionMiddle")}<span className="text-brand-600 font-mono">DevOps</span>{t("hero.descriptionAfter")}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <Link
                href="/projects"
                className="inline-flex h-11 items-center justify-center rounded-full bg-brand-500 px-6 text-sm font-medium text-brand-950 transition-colors hover:bg-brand-600"
              >
                {t("hero.projectsCta")}
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full border border-foreground/15 px-6 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
              >
                {t("actions.contactCta")}
              </Link>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-4 flex justify-center lg:justify-start"
            >
              <a
                href={cvPath}
                download={`CV_Bryan_TCHAJIP_${currentLang}.pdf`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-brand-500/40 px-6 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-50 dark:text-brand-400 dark:hover:bg-white/5"
              >
                <HugeiconsIcon icon={Download04Icon} size={18} strokeWidth={1.75} />
                {t("actions.downloadCv")}
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-8 flex justify-center lg:justify-start">
              <SocialLinks />
            </motion.div>
          </motion.div>

          <motion.div
            variants={photoReveal}
            initial="hidden"
            animate="show"
            className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:mx-0"
          >
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-400/40 to-brand-600/20 blur-2xl dark:from-brand-500/20 dark:to-brand-700/10" />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-foreground/10 shadow-2xl"
            >
              <Image
                src="/images/photoPro.png"
                alt="Bryan TCHAJIP"
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 20rem"
                className="object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-foreground/10 bg-background/90 px-4 py-2 text-xs font-medium whitespace-nowrap shadow-lg backdrop-blur"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-brand-500" />
              </span>
              {t("misc.openToWork")}
            </motion.div>
          </motion.div>
        </div>


      </section>
    </MotionConfig>
  );
}

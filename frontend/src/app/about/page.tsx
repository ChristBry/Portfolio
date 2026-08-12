"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { useTranslation } from "react-i18next";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Airplane01Icon,
  Briefcase02Icon,
  Certificate01Icon,
  Download04Icon,
  SquareArrowUpRight02Icon,
  Location01Icon,
  ToolsIcon,
} from "@hugeicons/core-free-icons";
import ReactIcon from "../../../public/images/icones/react_logo.svg";
import NextIcon from "../../../public/images/icones/next_logo.svg";
import TypescriptIcon from "../../../public/images/icones/typescript_logo.svg";
import JavaScriptIcon from "../../../public/images/icones/javascript_logo.svg";
import TailwindcssIcon from "../../../public/images/icones/tailwindcss_logo.svg";
import NodeJSIcon from "../../../public/images/icones/nodejs_logo.svg";
import SpringbootIcon from "../../../public/images/icones/spring_logo.svg";
import OracleIcon from "../../../public/images/icones/oracle_logo.svg";
import MysqlIcon from "../../../public/images/icones/mysql_logo.svg";
import MongodbIcon from "../../../public/images/icones/mongodb_logo.svg";
import GitIcon from "../../../public/images/icones/git_logo.svg";
import VercelIcon from "../../../public/images/icones/vercel_logo.svg";
import DockerIcon from "../../../public/images/icones/docker_logo.svg";
import SonarqubeIcon from "../../../public/images/icones/sonarqube_logo.svg";
import ClaudeIcon from "../../../public/images/icones/claude.svg";
import AsanaIcon from "../../../public/images/icones/asana_logo.svg";
import JiraIcon from "../../../public/images/icones/jira_logo.svg";
import NotionIcon from "../../../public/images/icones/notion_logo.svg";
import CIFLogo from "../../../public/images/icones/CIF_logo.png";
import HititLogo from "../../../public/images/icones/Hitit_logo.png";
import ProsLogo from "../../../public/images/icones/PROS_logo.png";

const orbs = [
  {
    className: "-left-32 top-0 h-96 w-96 bg-brand-400/25 dark:bg-brand-500/10",
    animate: { x: [0, 30, -10, 0], y: [0, 25, -15, 0], scale: [1, 1.08, 0.96, 1] },
    duration: 20,
  },
  {
    className: "-right-24 bottom-0 h-80 w-80 bg-brand-600/20 dark:bg-brand-400/10",
    animate: { x: [0, -25, 15, 0], y: [0, 30, -10, 0], scale: [1, 0.92, 1.05, 1] },
    duration: 24,
  },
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

const experienceIds = ["hefagroup", "yaapa", "flygabon", "biopharma"] as const;

const skillCategories = [
  {
    id: "frontend",
    items: [
      { name: "React", icon: ReactIcon },
      { name: "Next.js", icon: NextIcon },
      { name: "TypeScript", icon: TypescriptIcon },
      { name: "JavaScript", icon: JavaScriptIcon },
      { name: "Tailwind CSS", icon: TailwindcssIcon },
    ],
  },
  {
    id: "backend",
    items: [
      { name: "Node.js", icon: NodeJSIcon },
      { name: "Spring Boot", icon: SpringbootIcon },
    ],
  },
  {
    id: "database",
    items: [
      { name: "Oracle", icon: OracleIcon },
      { name: "MySQL", icon: MysqlIcon },
      { name: "MongoDB", icon: MongodbIcon },
    ],
  },
  {
    id: "tools",
    items: [
      { name: "Git", icon: GitIcon },
      { name: "Vercel", icon: VercelIcon },
      { name: "Docker", icon: DockerIcon },
      { name: "SonarQube", icon: SonarqubeIcon },
      { name: "Claude", icon: ClaudeIcon },
    ],
  },
  {
    id: "projectManagement",
    items: [
      { name: "Asana", icon: AsanaIcon },
      { name: "Jira", icon: JiraIcon },
      { name: "Notion", icon: NotionIcon },
    ],
  },
];

const certifications = [
  { id: "cif", image: CIFLogo },
  { id: "hitit", image: HititLogo },
  { id: "pros", image: ProsLogo },
];

export default function AboutPage() {
  const { t, i18n } = useTranslation("about");
  const currentLang = i18n.language?.startsWith('fr') ? 'FR' : 'EN';
  const cvPath = `/cv/CV_Bryan_TCHAJIP_${currentLang}.pdf`;

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden bg-background">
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

          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-16 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-12 lg:px-8 lg:py-28">
          {/* Colonne gauche : présentation */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center lg:text-left"
          >
            <motion.p variants={item} className="text-accent">
              {t("eyebrow")}
            </motion.p>
            <motion.h1 variants={item} className="mt-4">
              {t("heading")}
            </motion.h1>

            <motion.div
              variants={item}
              className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-foreground/60 lg:mx-0 lg:justify-start"
            >
              <span className="inline-flex items-center gap-1.5">
                <HugeiconsIcon icon={Location01Icon} size={16} strokeWidth={1.75} />
                {t("common:misc.location")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-brand-500" />
                </span>
                {t("common:misc.openToWork")}
              </span>
            </motion.div>

            <div className="mx-auto mt-8 max-w-xl space-y-5 text-base text-foreground/70 sm:text-md lg:mx-0">
              <motion.p variants={item}>
                {t("paragraph1Before")}<a href="https://www.flygabon.com" className="text-brand-500 hover:underline">FlyGabon</a>{t("paragraph1After")}
              </motion.p>

              <motion.p variants={item}>
                {t("paragraph2Before")}<a href="/programs/yatap" className="text-brand-500 hover:underline">{t("paragraph2Link1Text")}</a>{t("paragraph2Middle")}<a href="/programs/yatap" className="text-brand-500 hover:underline">{t("paragraph2Link2Text")}</a>{t("paragraph2After")}
              </motion.p>

              <motion.p variants={item}>
                {t("paragraph3Before")}<a href="https://hefagroups.com" className="text-brand-500 hover:underline">{t("paragraph3LinkText")}</a>{t("paragraph3Middle")}<a href="https://www.linkedin.com/company/emergence-jeune-afrique" className="text-brand-500 hover:underline">{t("paragraph3Link2Text")}</a>{t("paragraph3After")}
              </motion.p>
            </div>

            <motion.div
              variants={item}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full bg-brand-500 px-6 text-sm font-medium text-brand-950 transition-colors hover:bg-brand-600"
              >
                {t("common:actions.contactCta")}
              </Link>
              <a
                href={cvPath}
                download={`CV_Bryan_TCHAJIP_${currentLang}.pdf`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-foreground/15 px-6 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
              >
                <HugeiconsIcon icon={Download04Icon} size={18} strokeWidth={1.75} />
                {t("common:actions.downloadCv")}
              </a>
            </motion.div>
          </motion.div>

          {/* Colonne droite : photo + parcours */}
          <div className="flex flex-col gap-12">
            <motion.div
              variants={photoReveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:mx-0 lg:ml-auto"
            >
              <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-400/40 to-brand-600/20 blur-2xl dark:from-brand-500/20 dark:to-brand-700/10" />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-foreground/10 shadow-2xl"
              >
                <Image
                  src="/images/profile.jpg"
                  alt="Bryan TCHAJIP"
                  fill
                  priority
                  sizes="(min-width: 1024px) 24rem, 20rem"
                  className="object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-foreground/10 bg-background/90 px-4 py-2 text-xs font-medium whitespace-nowrap shadow-lg backdrop-blur"
              >
                <HugeiconsIcon icon={Airplane01Icon} size={16} strokeWidth={1.75} className="text-brand-600" />
                {t("badgeAviationTech")}
              </motion.div>
            </motion.div>

            {/* Expérience professionnelle */}
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.h3 variants={item} className="flex items-center gap-2">
                <HugeiconsIcon icon={Briefcase02Icon} size={22} strokeWidth={1.75} className="text-brand-600" />
                {t("experienceHeading")}
              </motion.h3>

              <div className="mt-6 space-y-6 border-l border-foreground/10 pl-6">
                {experienceIds.map((experienceId) => (
                  <motion.div key={experienceId} variants={item} className="relative">
                    <span className="absolute top-1.5 -left-[1.6rem] size-2.5 rounded-full bg-brand-500 ring-4 ring-background" />
                    <p className="text-accent">{t(`experiences.${experienceId}.period`)}</p>
                    <h5 className="mt-1">{t(`experiences.${experienceId}.role`)}</h5>
                    <p className="text-sm font-medium text-brand-700 dark:text-brand-400">
                      {t(`experiences.${experienceId}.org`)}
                    </p>
                    <p className="mt-2 text-sm text-foreground/70">{t(`experiences.${experienceId}.description`)}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Compétences & outils */}
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.h3 variants={item} className="flex items-center gap-2">
                <HugeiconsIcon icon={ToolsIcon} size={22} strokeWidth={1.75} className="text-brand-600" />
                {t("skillsHeading")}
              </motion.h3>

              <div className="mt-6 space-y-5">
                {skillCategories.map((category) => (
                  <motion.div key={category.id} variants={item}>
                    <h6 className="text-foreground/50">{t(`skillCategories.${category.id}`)}</h6>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {category.items.map((skill) => (
                        <span key={skill.name} className="badge-tech inline-flex items-center gap-1.5">
                          <Image src={skill.icon} alt={skill.name} width={18} height={18} />
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.h3 variants={item} className="flex items-center gap-2">
                <HugeiconsIcon icon={Certificate01Icon} size={22} strokeWidth={1.75} className="text-brand-600" />
                {t("certificationsHeading")}
              </motion.h3>

              <div className="mt-6 space-y-3">
                {certifications.map((certification) => (
                  <motion.div
                    key={certification.id}
                    variants={item}
                    className="flex items-center gap-4 rounded-2xl border border-foreground/10 p-4"
                  >
                    <Image
                      src={certification.image}
                      alt={t(`certifications.${certification.id}.title`)}
                      width={50}
                      height={58}
                    />
                    <div>
                      <h6 className="text-foreground">{t(`certifications.${certification.id}.title`)}</h6>
                      <p className="text-sm text-foreground/60">
                        {t(`certifications.${certification.id}.org`)} · {t(`certifications.${certification.id}.date`)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={item} className="mt-7">
                <a
                  href="https://www.linkedin.com/in/bryan-tchajip"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 transition-colors hover:text-brand-700 hover:underline dark:text-brand-400"
                >
                  {t("certificationsLinkText")} <HugeiconsIcon icon={SquareArrowUpRight02Icon} size={16} strokeWidth={1.75} />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

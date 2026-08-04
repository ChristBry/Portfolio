"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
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

const experiences = [
  {
    role: "YATAP Program Manager",
    org: "YAAPA — Young African Aviation Professional Association",
    period: "Août 2023 — Aujourd'hui",
    description:
      "Coordination d'une équipe de jeunes développeurs pour concevoir et déployer des solutions technologiques au service de l'aéronautique africaine.",
  },
  {
    role: "Développeur & Intégrateur d'applications métier",
    org: "Afrijet / FlyGbabon",
    period: "Août 2023 — Aujourd'hui",
    description:
      "Mise en place du système d'information, déploiement d'une stratégie de digitalisation et veille technologique.",
  },
  {
    role: "Assistant IT (Stagiaire)",
    org: "Les Laboratoires Biopharma",
    period: "Juin 2022 — Sept. 2022",
    description:
      "Gestion du parc informatique, maintenance des équipements informatiques et suivi du système d'information.",
  },
];

const skillCategories = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: ReactIcon },
      { name: "Next.js", icon: NextIcon },
      { name: "TypeScript", icon: TypescriptIcon },
      { name: "JavaScript", icon: JavaScriptIcon },
      { name: "Tailwind CSS", icon: TailwindcssIcon },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: NodeJSIcon },
      { name: "Spring Boot", icon: SpringbootIcon },
    ],
  },
  {
    title: "Base de données",
    items: [
      { name: "Oracle", icon: OracleIcon },
      { name: "MySQL", icon: MysqlIcon },
      { name: "MongoDB", icon: MongodbIcon },
    ],
  },
  {
    title: "Outils",
    items: [
      { name: "Git", icon: GitIcon },
      { name: "Vercel", icon: VercelIcon },
      { name: "Docker", icon: DockerIcon },
      { name: "SonarQube", icon: SonarqubeIcon },
      { name: "Claude", icon: ClaudeIcon },
    ],
  },
  {
    title: "Gestion de projet",
    items: [
      { name: "Asana", icon: AsanaIcon },
      { name: "Jira", icon: JiraIcon },
      { name: "Notion", icon: NotionIcon },
    ],
  },
];

const certifications = [
  {
    title: "Introduction à la Gestion de Projet",
    org: "CIF",
    date: "Mars 2025",
    image: CIFLogo,
  },
  {
    title: "Système Hitit",
    org: "Hitit",
    date: "Décembre 2025",
    image: HititLogo,
  },
  {
    title: "CMS PROS",
    org: "PROS",
    date: "Avril 2026",
    image: ProsLogo,
  },
];

export default function AboutPage() {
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
              À propos de moi
            </motion.p>
            <motion.h1 variants={item} className="mt-4">
              Je suis Bryan TCHAJIP, jeune passionné des technologies aériennes.
            </motion.h1>

            <motion.div
              variants={item}
              className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-foreground/60 lg:mx-0 lg:justify-start"
            >
              <span className="inline-flex items-center gap-1.5">
                <HugeiconsIcon icon={Location01Icon} size={16} strokeWidth={1.75} />
                Douala, Cameroun
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-brand-500" />
                </span>
                Ouvert aux opportunités
              </span>
            </motion.div>

            <div className="mx-auto mt-8 max-w-xl space-y-5 text-base text-foreground/70 sm:text-md lg:mx-0">
              <motion.p variants={item}>
                Je travaille actuellement chez <a href="https://www.flygabon.com" className="text-brand-500 hover:underline">FlyGabon</a>, où je participe à la mise en place du système d'information,
                au développement et déploiement d'application métier et à la veille technologique de l'entreprise ceci représente pour moi une expérience de terrain qui m'apprend à concilier exigences techniques et réalités métier.
              </motion.p>

              <motion.p variants={item}>
                 En parallèle, je suis Responsable du programme <a href="/programs/yatap" className="text-brand-500 hover:underline">YATAP (Young Aviation Tech Africa Program)</a> au sein de <a href="/programs/yatap" className="text-brand-500 hover:underline">YAAPA (Young African Aviation Professional Association)</a>,
                je pilote une équipe de jeunes développeurs autour d'un même objectif : faire entrer les nouvelles technologies dans le secteur aéronautique africain.
              </motion.p>

              <motion.p variants={item}>
                Titulaire d'un Master en Systèmes d'Information, je suis animé par la créativité, l'innovation et l'entrepreneuriat. Je m'implique aussi au sein
                d'<a href="/programs/emergence" className="text-brand-500 hover:underline">Emergence Jeune Afrique</a> auprès de jeunes porteurs de projets, et reste toujours curieux d'échanger avec d'autres passionnés de tech.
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
                Me contacter
              </Link>
              <a
                href="/cv/CV_Bryan_TCHAJIP.pdf"
                download
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-foreground/15 px-6 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
              >
                <HugeiconsIcon icon={Download04Icon} size={18} strokeWidth={1.75} />
                Télécharger mon CV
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
                Aviation &amp; Tech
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
                Expérience professionnelle
              </motion.h3>

              <div className="mt-6 space-y-6 border-l border-foreground/10 pl-6">
                {experiences.map((experience) => (
                  <motion.div key={experience.role} variants={item} className="relative">
                    <span className="absolute top-1.5 -left-[1.6rem] size-2.5 rounded-full bg-brand-500 ring-4 ring-background" />
                    <p className="text-accent">{experience.period}</p>
                    <h5 className="mt-1">{experience.role}</h5>
                    <p className="text-sm font-medium text-brand-700 dark:text-brand-400">{experience.org}</p>
                    <p className="mt-2 text-sm text-foreground/70">{experience.description}</p>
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
                Compétences &amp; outils
              </motion.h3>

              <div className="mt-6 space-y-5">
                {skillCategories.map((category) => (
                  <motion.div key={category.title} variants={item}>
                    <h6 className="text-foreground/50">{category.title}</h6>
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
                Certifications
              </motion.h3>

              <div className="mt-6 space-y-3">
                {certifications.map((certification) => (
                  <motion.div
                    key={certification.title}
                    variants={item}
                    className="flex items-center gap-4 rounded-2xl border border-foreground/10 p-4"
                  >
                      <Image src={certification.image} alt={certification.title} width={50} height={58} />
                    <div>
                      <h6 className="text-foreground">{certification.title}</h6>
                      <p className="text-sm text-foreground/60">
                        {certification.org} · {certification.date}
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
                  Voir le détail de mes certifications sur LinkedIn <HugeiconsIcon icon={SquareArrowUpRight02Icon} size={16} strokeWidth={1.75} />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

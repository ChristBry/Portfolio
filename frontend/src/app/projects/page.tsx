"use client";

import Image from "next/image";
import { motion, MotionConfig } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import {
    SquareArrowUpRight02Icon,
    Briefcase02Icon,
    BrowserIcon,
    GithubIcon,
    ImageAdd02Icon,
    PlusSignCircleIcon,
    RacingFlagIcon,
} from "@hugeicons/core-free-icons";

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
    show: { transition: { staggerChildren: 0.1 } },
};

const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

type Project = {
    title: string;
    description: string;
    href?: string;
    tags?: string[];
    image?: string;
};

type ProjectBlock = {
    id: string;
    title: string;
    description: string;
    icon: IconSvgElement;
    projects: Project[];
};

const projectBlocks: ProjectBlock[] = [
    {
        id: "web-applications",
        title: "Web Applications",
        description: "Applications web conçues et développées de bout en bout, du frontend au déploiement.",
        icon: BrowserIcon,
        projects: [
            {
                title: "D-STORE",
                description: "Boutique en ligne : catalogue produits, présentation et tunnel d'achat.",
                href: "https://dstore237.company.site/",
                tags: ["E-commerce"],
                image: "/images/dstore.PNG",
            },
        ],
    },
    {
        id: "opensource",
        title: "Contributions Open Source",
        description: "Contributions à des projets open source partagés par la communauté.",
        icon: GithubIcon,
        projects: [],
    },
    {
        id: "challenges",
        title: "Challenges personnels",
        description: "Projets menés pour progresser, expérimenter et relever des défis techniques.",
        icon: RacingFlagIcon,
        projects: [],
    },
    {
        id: "professionnel",
        title: "Projets professionnels",
        description: "Réalisations menées dans le cadre de mes missions professionnelles et associatives.",
        icon: Briefcase02Icon,
        projects: [
            {
                title: "YAAPA — Young African Aviation Professional Association",
                description: "Site officiel de l'association YAAPA, dont je pilote le programme YATAP.",
                href: "https://yaapaforafrica.org/",
                tags: ["Site institutionnel"],
                image: "/images/yaapa.PNG",
            },
            {
                title: "FlyGabon — Compagnie aérienne",
                description: "Site officiel de la compagnie, dont je suis développeur.",
                href: "https://flygabon.online/",
                tags: ["Entreprise"],
                image: "/images/flygabon.png",
            },
            {
                title: "CMS airTRFX — FlyGabon",
                description: "CMS airTRFX de PROS, qui est un CMS qui permet d'améliorer le SEO de la compagnie.",
                href: "https://flygabon.online/fr/vols/",
                tags: ["Entreprise"],
                image: "/images/CMSFlygabon.png",
            },
        ],
    },
];

function ProjectCard({ project }: { project: Project }) {
    return (
        <motion.div
            variants={item}
            className="group overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.02] transition-colors hover:border-brand-500/30"
        >
            <div
                className={`relative flex aspect-video items-center justify-center overflow-hidden border-b bg-foreground/[0.03] ${project.image ? "border-foreground/10" : "border-dashed border-foreground/15"
                    }`}
            >
                {project.image ? (
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                    />
                ) : (
                    <div className="flex flex-col items-center gap-2 text-foreground/30">
                        <HugeiconsIcon icon={ImageAdd02Icon} size={28} strokeWidth={1.5} />
                        <span className="text-xs font-medium">Capture d&apos;écran à venir</span>
                    </div>
                )}
            </div>

            <div className="p-6">
                <h4>{project.title}</h4>
                <p className="mt-2 text-sm text-foreground/70">{project.description}</p>

                {project.tags && project.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <span key={tag} className="badge-tech">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                {project.href && (
                    <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 transition-colors hover:text-brand-700 hover:underline dark:text-brand-400"
                    >
                        Voir le projet
                        <HugeiconsIcon icon={SquareArrowUpRight02Icon} size={15} strokeWidth={2} />
                    </a>
                )}
            </div>
        </motion.div>
    );
}

function EmptyProjectCard() {
    return (
        <motion.div
            variants={item}
            className="flex aspect-video flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-foreground/15 text-foreground/30 sm:aspect-auto sm:min-h-[16rem]"
        >
            <HugeiconsIcon icon={PlusSignCircleIcon} size={26} strokeWidth={1.5} />
            <span className="text-xs font-medium">Projet à venir</span>
        </motion.div>
    );
}

export default function ProjectsPage() {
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

                <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        className="mx-auto max-w-2xl text-center"
                    >
                        <motion.p variants={item} className="text-accent">
                            Portfolio
                        </motion.p>
                        <motion.h1 variants={item} className="mt-4">
                            Mes projets
                        </motion.h1>
                        <motion.p variants={item} className="mx-auto mt-6 max-w-xl text-base text-foreground/70 sm:text-lg">
                            Une sélection de projets web, contributions open source, défis personnels et réalisations
                            professionnelles. Des preuves par la pratique de ce que je sais construire.
                        </motion.p>
                    </motion.div>

                    <div className="mt-20 space-y-24">
                        {projectBlocks.map((block) => (
                            <motion.div
                                key={block.id}
                                variants={container}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.15 }}
                            >
                                <motion.div variants={item} className="flex items-center gap-3">
                                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 dark:bg-white/10 dark:text-brand-400">
                                        <HugeiconsIcon icon={block.icon} size={22} strokeWidth={1.75} />
                                    </span>
                                    <div>
                                        <h2>{block.title}</h2>
                                        <p className="text-sm text-foreground/60">{block.description}</p>
                                    </div>
                                </motion.div>

                                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                    {block.projects.map((project) => (
                                        <ProjectCard key={project.title} project={project} />
                                    ))}
                                    {Array.from({ length: Math.max(3 - block.projects.length, 0) }).map((_, index) => (
                                        <EmptyProjectCard key={index} />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}

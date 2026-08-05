"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { useTranslation } from "react-i18next";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  SquareArrowUpRight02Icon,
  Calendar03Icon,
  Clock01Icon,
  PlusSignCircleIcon,
} from "@hugeicons/core-free-icons";
import { posts, type BlogPostMeta } from "@/lib/blog/posts";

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

const placeholderSlots = Math.max(3 - posts.length, 0);

function PostCard({ post }: { post: BlogPostMeta }) {
  const { t } = useTranslation("blog");

  return (
    <motion.div variants={item}>
      <Link
        href={`/blog/${post.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.02] transition-colors hover:border-brand-500/30"
      >
        <div className="relative aspect-video overflow-hidden border-b border-foreground/10 bg-foreground/[0.03]">
          <Image
            src={post.cover}
            alt={t(`posts.${post.slug}.title`)}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <span className="badge-tech w-fit">{t(`posts.${post.slug}.category`)}</span>
          <h4 className="mt-3">{t(`posts.${post.slug}.title`)}</h4>
          <p className="mt-2 text-sm text-foreground/70">{t(`posts.${post.slug}.excerpt`)}</p>

          <div className="mt-4 flex items-center gap-4 text-xs text-foreground/50">
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={Calendar03Icon} size={14} strokeWidth={1.75} />
              {t(`posts.${post.slug}.date`)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={1.75} />
              {t(`posts.${post.slug}.readTime`)}
            </span>
          </div>

          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 transition-colors group-hover:text-brand-700 dark:text-brand-400">
            {t("readArticle")}
            <HugeiconsIcon icon={SquareArrowUpRight02Icon} size={15} strokeWidth={2} />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

function EmptyPostCard() {
  const { t } = useTranslation("blog");

  return (
    <motion.div
      variants={item}
      className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-foreground/15 text-foreground/30 sm:aspect-auto sm:min-h-[20rem]"
    >
      <HugeiconsIcon icon={PlusSignCircleIcon} size={26} strokeWidth={1.5} />
      <span className="text-xs font-medium">{t("articleComingSoon")}</span>
    </motion.div>
  );
}

export default function BlogPage() {
  const { t } = useTranslation("blog");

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
              {t("eyebrow")}
            </motion.p>
            <motion.h1 variants={item} className="mt-4">
              {t("heading")}
            </motion.h1>
            <motion.p variants={item} className="mx-auto mt-6 max-w-xl text-base text-foreground/70 sm:text-lg">
              {t("description")}
            </motion.p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
            {Array.from({ length: placeholderSlots }).map((_, index) => (
              <EmptyPostCard key={index} />
            ))}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

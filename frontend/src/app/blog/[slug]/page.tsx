import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, Calendar03Icon, Clock01Icon } from "@hugeicons/core-free-icons";
import { getPostBySlug, posts } from "@/lib/blog/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--color-brand-500)_1px,transparent_0)] bg-[size:32px_32px] opacity-[0.15] dark:opacity-[0.07]" />
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-400/25 blur-3xl dark:bg-brand-500/10" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-600/20 blur-3xl dark:bg-brand-400/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-foreground/60 transition-colors hover:text-brand-600"
        >
          <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={1.75} />
          Retour au blog
        </Link>

        <div className="mt-6">
          <span className="badge-tech">{post.category}</span>
          <h1 className="mt-4">{post.title}</h1>

          <div className="mt-4 flex items-center gap-4 text-sm text-foreground/50">
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={Calendar03Icon} size={15} strokeWidth={1.75} />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={Clock01Icon} size={15} strokeWidth={1.75} />
              {post.readTime} de lecture
            </span>
          </div>
        </div>

        <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.03]">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 48rem, 100vw"
            priority
            className="object-cover"
          />
        </div>

        <article className="mt-10">
          {post.content.map((block, index) => {
            if (block.type === "h2") {
              return (
                <h2 key={index} className="mt-10 first:mt-0">
                  {block.text}
                </h2>
              );
            }

            if (block.type === "code") {
              return (
                <pre
                  key={index}
                  className="mt-4 overflow-x-auto rounded-xl border border-foreground/10 bg-foreground/[0.03] p-4 text-sm"
                >
                  <code>{block.code}</code>
                </pre>
              );
            }

            return (
              <p key={index} className="mt-4 text-base leading-relaxed text-foreground/80">
                {block.text}
              </p>
            );
          })}
        </article>

        <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm text-foreground/70">
            Une question sur cet article, ou envie d&apos;échanger ?
          </p>
          <Link
            href="/contact"
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-medium text-brand-950 transition-colors hover:bg-brand-600"
          >
            Me contacter
          </Link>
        </div>
      </div>
    </section>
  );
}

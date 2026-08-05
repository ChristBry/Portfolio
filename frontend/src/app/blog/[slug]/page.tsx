import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug, posts } from "@/lib/blog/posts";
import { resources } from "@/lib/i18n/resources";
import { BlogPostContent } from "@/components/blog/BlogPostContent";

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
  const postContent = resources.fr.blog.posts[slug as keyof typeof resources.fr.blog.posts];

  if (!post || !postContent) return {};

  return {
    title: postContent.title,
    description: postContent.excerpt,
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

  return <BlogPostContent slug={post.slug} cover={post.cover} />;
}

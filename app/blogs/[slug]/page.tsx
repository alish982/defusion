import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import LayoutWrapper from "@/components/layouts/LayoutWrapper";
import BlogBody from "./components/BlogBody";
import { blogs, getBlogBySlug } from "@/data/blogs";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) return {};

  return {
    title: `${blog.title} — DEEPFUSION AI Labs`,
    description: blog.summary,
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) notFound();

  return (
 <main className="min-h-screen w-full bg-black px-4 pt-[112px] pb-16 text-white sm:px-6 md:pt-[144px] lg:pt-[176px] lg:pb-20">
  <div className="mx-auto flex w-full flex-col items-center">
    <div className="text-center">
      <p className="text-[12px] uppercase text-[#FFFFFFB2] md:text-[14px]">
        Blog / {blog.category}
      </p>
      <h1 className="mt-4 max-w-[720px] font-creato text-[28px] leading-[1.1] sm:text-[32px] md:mt-6 md:text-[40px]">
        {blog.title}
      </h1>
    </div>

    <div className="relative mx-auto mt-8 aspect-[16/10] w-full max-w-[840px] overflow-hidden rounded-lg sm:aspect-[2/1] md:mt-12 md:rounded-lg">
      <Image
        alt={blog.imageAlt || blog.title}
        src={blog.image || "/images/image1.png"}
        fill
        priority
        className="object-cover"
      />
    </div>

    {/* replaces <LayoutWrapper>: full width, centered, 1216px max */}
    <div className="mx-auto w-full max-w-[1216px]">
      {blog.sections && blog.sections.length > 0 ? (
        <div className="mt-10 md:mt-14 lg:mt-20">
          <BlogBody
            sections={blog.sections}
            publishedAt={blog.publishedAt}
            readTime={blog.readTime}
          />
        </div>
      ) : null}
    </div>
  </div>
</main>
  );
}
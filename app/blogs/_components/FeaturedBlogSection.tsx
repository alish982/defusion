import Image from 'next/image';
import Link from 'next/link';

import Button from '@/components/ui/Button';

import type { Blog } from '@/data/blogs';
import { formatDate } from '@/utils/format-date';

export default function FeaturedBlogSection({ blog }: { blog: Blog }) {
  const { slug, category, title, publishedAt, readTime, image, imageAlt } =
    blog;

  return (
    <article className="flex flex-col gap-4 lg:flex-row">
      <div className="relative aspect-679/453 w-full shrink-0 overflow-hidden rounded-lg lg:w-1/2 xl:w-169.75">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="(min-width: 1280px) 679px, (min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-8 rounded-lg bg-[#121212] p-5 md:p-8">
        <div className="flex flex-col gap-4 md:gap-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="size-2 rotate-45 bg-[#5caeff]"
            />
            <p className="text-[14px] leading-[1.1] text-white/80 uppercase md:text-[16px]">
              {category}
            </p>
          </div>

          <h2 className="font-creato text-[24px] font-normal leading-[1.1] tracking-[-1px] text-[#f4f4f5] md:text-[32px]">
            {title}
          </h2>

          <div className="flex items-center gap-2.5 text-[14px] leading-[1.4] text-[#a1a1aa] uppercase">
            <span>{readTime}</span>
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[rgba(226,232,240,0.3)]"
            />
            <time dateTime={publishedAt}>{formatDate(publishedAt, 'short')}</time>
          </div>
        </div>

        <Button
          as={Link}
          variant="subtle"
          href={`/blogs/${slug}`}
          className="w-full md:w-fit"
        >
          Read the Article
        </Button>
      </div>
    </article>
  );
}

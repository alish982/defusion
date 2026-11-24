import Image from 'next/image';
import Link from 'next/link';

import type { Blog } from '@/data/blogs';
import { formatDate } from '@/utils/format-date';

export default function BlogCard({ blog }: { blog: Blog }) {
  const { slug, category, title, publishedAt, image, imageAlt } = blog;

  return (
    <Link
      href={`/blogs/${slug}`}
      className="group border-gradient flex flex-col overflow-hidden rounded-[10px] [--border-gradient-width:0.5px]"
    >
      <div className="relative aspect-420/240 w-full overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-6 bg-[#121212] p-5">
        <p className="text-[14px] leading-[1.4] text-[#a1a1aa] uppercase">
          {category}
        </p>
        <div className="flex flex-col gap-3">
          <h3 className="font-creato text-[18px] font-medium leading-[1.2] text-[#f4f4f5]">
            {title}
          </h3>
          <time
            dateTime={publishedAt}
            className="text-[12px] leading-[1.4] text-[#a1a1aa] uppercase"
          >
            {formatDate(publishedAt, 'month')}
          </time>
        </div>
      </div>
    </Link>
  );
}

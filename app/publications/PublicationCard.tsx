import Image from 'next/image';

import Button from '@/components/ui/Button';
import CiteButton from './CiteButton';

import { formatBibtex, type Citation } from '@/utils/bibtex';
import { formatDate } from '@/utils/format-date';

type PublicationCardProps = {
  date: string;
  tag: string;
  title: string;
  image?: string;
  imageAlt?: string;
  accent?: string;
  readHref?: string;
  citation: Citation;
  className?: string;
};

export default function PublicationCard({
  date,
  tag,
  title,
  image = '/images/image1.png',
  imageAlt = '',
  readHref = '#',
  citation,
  className = '',
}: PublicationCardProps) {
  return (
    <div
      className={`border-gradient flex flex-col overflow-hidden rounded-2xl [--border-gradient-fill:#181818] ${className}`}
    >
      <div className="relative aspect-[4/3] md:h-[225px]">
        <Image src={image} alt={imageAlt} fill className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[12px] uppercase tracking-wide text-muted-2">
          {tag}
          {'  '}- <time dateTime={date}>{formatDate(date, 'monthYear')}</time>
        </p>
        <h3 className="mt-3 font-creato text-[18px] font-medium leading-snug line-clamp-2">
          {title}
        </h3>
        <div className="mt-auto grid grid-cols-2 gap-[13px] pt-4">
          <Button
            as="a"
            variant="subtle"
            href={readHref}
            className="h-11! min-w-0 px-2!"
          >
            Read
          </Button>
          <CiteButton bibtex={formatBibtex({ title, date, citation })} />
        </div>
      </div>
    </div>
  );
}

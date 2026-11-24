import Link from 'next/link';

import Button from '@/components/ui/Button';
import PublicationCard from '@/app/publications/PublicationCard';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';

import { publications } from '@/data/publications';

const RECENT_PUBLICATIONS = publications.slice(0, 3);

export default function PublicationsSection() {
  return (
    <section id="research" className="py-8 lg:py-28">
      <LayoutWrapper>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-2 w-2 rotate-45 bg-blue-500" />
              <span>Research</span>
            </div>
            <h2 className="mt-4 text-balance text-[1.75rem] font-normal font-creato leading-tight tracking-tight sm:text-3xl sm:whitespace-nowrap">
              DeepFusion AI&apos;s Recent
              <br className="sm:hidden" /> Works
            </h2>
          </div>
          <Button
            as={Link}
            variant="outline"
            href="/publications"
            className="max-md:hidden"
          >
            All Publications
          </Button>
        </div>

        {/* Desktop: grid */}
        <div className="mt-12 hidden gap-6 lg:grid lg:grid-cols-3">
          {RECENT_PUBLICATIONS.map((p) => (
            <PublicationCard
              date={p.date}
              key={p.slug}
              tag={p.category}
              title={p.title}
              accent={p.accent}
              citation={p.citation}
            />
          ))}
        </div>

        {/* Mobile / tablet: swipeable slider */}
        <div className="mt-8 sm:mt-12 lg:hidden">
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 -mx-4 scrollbar-hide">
            {RECENT_PUBLICATIONS.map((p) => (
              <PublicationCard
                key={p.slug}
                date={p.date}
                tag={p.category}
                title={p.title}
                accent={p.accent}
                citation={p.citation}
                className="w-[85%] shrink-0 snap-center sm:w-[45%] sm:snap-start"
              />
            ))}
          </div>
        </div>

        <div className="mt-8 flex md:hidden">
          <Button
            as={Link}
            variant="gradient"
            href="/publications"
            className="w-full"
          >
            All Publications
          </Button>
        </div>
      </LayoutWrapper>
    </section>
  );
}

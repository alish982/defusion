import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import type { LegalDocument } from '@/data/legal';
import { formatDate } from '@/utils/format-date';

import GradientText from './GradientText';
import LegalSection from './LegalSection';

export default function LegalPage({ document }: { document: LegalDocument }) {
  const { title, intro, lastUpdated, sections } = document;

  return (
    <main className="pt-24 pb-8 md:pt-43 md:pb-21">
      <LayoutWrapper>
        <div className="flex max-w-[800px] flex-col gap-10 md:gap-17">
          <header className="flex flex-col gap-[19px]">
            <GradientText
              as="h1"
              className="w-fit font-creato text-[2.75rem] font-normal leading-[1] tracking-[-2px] md:text-[64px]"
            >
              {title}
            </GradientText>
            <p className="text-[14px] leading-[1.4] text-white/70 md:text-[16px] md:leading-[1.5] md:text-white/78">
              {intro}
            </p>
            <p className="text-[14px] leading-none text-white/70">
              Last updated:{' '}
              <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>
            </p>
          </header>

          <div className="flex flex-col gap-8 text-[14px] leading-[1.5] text-white/70 md:gap-10 md:text-[16px]">
            {sections.map((section, i) => (
              <LegalSection
                key={section.title}
                number={i + 1}
                section={section}
              />
            ))}
          </div>
        </div>
      </LayoutWrapper>
    </main>
  );
}

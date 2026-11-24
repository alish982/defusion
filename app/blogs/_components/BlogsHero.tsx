import GradientText from '@/components/shared/GradientText';

export default function BlogsHero() {
  return (
    <div className="flex max-w-[679px] flex-col gap-4 md:gap-5">
      <GradientText
        as="h1"
        className="font-creato text-[44px] font-normal leading-[0.88] tracking-[-2px] lg:text-[76px]"
      >
        Blogs &amp; Articles
      </GradientText>
      <p className="text-[16px] leading-[1.5] text-white/70 md:text-[18px]">
        A structured review of your channels, creative, funnel and data that
        pinpoints the one or two things actually holding growth back, and what
        to fix first.
      </p>
    </div>
  );
}

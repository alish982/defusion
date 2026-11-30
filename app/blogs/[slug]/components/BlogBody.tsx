"use client";

import { useMemo, useRef } from "react";

import TableOfContents, { type TocItem } from "./TableOfContents";
import { calculateReadTime } from "@/utils/get-calculate-time";
import { formatDate } from "@/utils/format-date";
import { type BlogSection } from "@/data/blogs";

const INTRO =
  "Real-time speech recognition has become table stakes for modern voice interfaces — but for low-resource languages like Nepali, streaming ASR remains a largely unsolved problem. Most published Nepali ASR work focuses on offline, full-utterance transcription, where the model can see the entire audio clip before producing a transcript.";

export default function BlogBody({
  sections,
  publishedAt,
  readTime,
}: {
  sections: BlogSection[];
  publishedAt?: string;
  readTime?: string;
}) {
  const articleRef = useRef<HTMLDivElement>(null);
  const items: TocItem[] = sections.map(({ id, title }) => ({ id, title }));

  const readTimeMinutes = useMemo(() => {
    const html = [
      `<p>${INTRO}</p>`,
      `<p>${INTRO}</p>`,
      ...sections.flatMap((section) => [
        `<h2>${section.title}</h2>`,
        ...section.paragraphs.map((text) => `<p>${text}</p>`),
      ]),
    ].join("\n");

    return calculateReadTime(html);
  }, [sections]);

  return (
    <div className="flex w-full flex-col gap-8 lg:grid lg:grid-cols-[1fr_minmax(0,630px)_1fr] lg:gap-0">
      {/* LEFT: TOC, pushed against the article */}
      <div className="hidden lg:col-start-1 lg:row-start-1 lg:flex lg:justify-end lg:pr-10 xl:pr-[42px]">
        <TableOfContents items={items} articleRef={articleRef} />
      </div>

      {/* RIGHT: meta, same row as the article */}
      <div className="order-first flex flex-row flex-wrap items-center gap-x-5 gap-y-2 lg:order-none lg:col-start-3 lg:row-start-1 lg:flex-col lg:items-start lg:gap-5 lg:pl-10 xl:pl-[130px]">
        {publishedAt ? (
          <time
            dateTime={publishedAt}
            className="text-[12px] leading-[1.4] text-[#a1a1aa] uppercase"
          >
            {formatDate(publishedAt, "month")}
          </time>
        ) : null}
        <p className="meta-text">{readTime ?? `${readTimeMinutes} min read`}</p>
        <p className="meta-text cursor-pointer">Share</p>
      </div>

      {/* CENTER: article, same center line as the image */}
      <div
        ref={articleRef}
        className="mx-auto flex w-full min-w-0 max-w-[630px] flex-col gap-10 md:gap-[56px] lg:col-start-2 lg:row-start-1"
      >
        <div className="flex flex-col gap-5">
          <p className="prose-body">{INTRO}</p>
          <p className="prose-body">{INTRO}</p>
        </div>

        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 lg:scroll-mt-32"
          >
            <h2 className="blog-heading">{section.title}</h2>
            <div className="mt-4 flex flex-col gap-4 md:mt-6 md:gap-5">
              {section.paragraphs.map((text, i) => (
                <p key={i} className="prose-body">
                  {text}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
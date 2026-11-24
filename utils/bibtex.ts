import { getYear } from "./format-date";

export type Citation = {
  key: string;
  authors: string;
  venue: string;
};

export function formatBibtex({
  title,
  date,
  citation,
}: {
  title: string;
  /** ISO publication date, such as "2026-08". */
  date: string;
  citation: Citation;
}) {
  return [
    `@article{${citation.key},`,
    `  title   = {${title}},`,
    `  author  = {${citation.authors}},`,
    `  journal = {${citation.venue}},`,
    `  year    = {${getYear(date)}}`,
    "}",
  ].join("\n");
}

"use client";

import { useMemo, useRef, useState } from "react";
import { useLenis } from "lenis/react";

import FilterTabs from "@/components/ui/FilterTabs";
import Pagination from "@/components/ui/Pagination";
import SearchInput from "@/components/ui/SearchInput";
import { BLOG_TYPES, type Blog, type BlogType } from "@/data/blogs";

import BlogCard from "./BlogCard";

type Filter = "All" | BlogType;

const FILTERS: Filter[] = ["All", ...BLOG_TYPES];
const ITEMS_PER_PAGE = 9;

export default function BlogsListSection({ blogs }: { blogs: Blog[] }) {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const filteredBlogs = useMemo(() => {
    const search = query.trim().toLowerCase();

    return blogs.filter(
      (blog) =>
        (activeFilter === "All" || blog.type === activeFilter) &&
        (!search ||
          blog.title.toLowerCase().includes(search) ||
          blog.category.toLowerCase().includes(search)),
    );
  }, [blogs, activeFilter, query]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBlogs.length / ITEMS_PER_PAGE),
  );
  const pageStart = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleBlogs = filteredBlogs.slice(
    pageStart,
    pageStart + ITEMS_PER_PAGE,
  );

  const handleFilterChange = (filter: Filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setCurrentPage(1);
  };

  const handlePageChange = (
    page: number,
    e?: React.MouseEvent<HTMLButtonElement>,
  ) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    e?.currentTarget.blur();
    setCurrentPage(page);

    if (lenis && topRef.current) {
      lenis.scrollTo(topRef.current, { offset: -120, duration: 0.9 });
    }
  };

  return (
    <section ref={topRef} className="flex flex-col gap-8">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <FilterTabs
          options={FILTERS}
          value={activeFilter}
          onChange={handleFilterChange}
          ariaLabel="Filter blogs by type"
          className="md:flex-1"
        />
        <SearchInput
          value={query}
          onChange={handleQueryChange}
          placeholder="Search"
          label="Search blogs"
          className="w-full md:w-87 md:shrink-0"
        />
      </div>

      {visibleBlogs.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleBlogs.map((blog) => (
            <BlogCard key={blog.slug} blog={blog} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-[14px] text-neutral-500">
          No articles match your search.
        </p>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </section>
  );
}

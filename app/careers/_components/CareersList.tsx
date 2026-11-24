'use client';

import { useState } from 'react';
import FilterTabs from '@/components/ui/FilterTabs';
import { JOBS, JOB_TYPES, type JobType } from '@/data/careers';

import { OPEN_ROLES_ID } from './CareersHero';
import JobRow from './JobRow';

type Filter = 'All Careers' | JobType;

const FILTERS: Filter[] = ['All Careers', ...JOB_TYPES];

export default function CareersList() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All Careers');

  const visibleTypes = JOB_TYPES.filter(
    (type) => activeFilter === 'All Careers' || activeFilter === type,
  );

  return (
    <div id={OPEN_ROLES_ID} className="flex flex-col gap-12 md:gap-20">
      <div className="flex flex-col gap-8 md:gap-10">
        <h2 className="max-w-67.25 font-creato text-[28px] font-normal leading-[1.1] tracking-[-1px] text-[#f4f4f5] md:max-w-none md:text-[40px] md:text-white">
          Find the role that fits you best.
        </h2>

        <FilterTabs
          options={FILTERS}
          value={activeFilter}
          onChange={setActiveFilter}
          ariaLabel="Filter roles by type"
        />
      </div>

      {visibleTypes.map((type) => (
        <section key={type} className="flex flex-col gap-6 md:gap-8">
          <h3 className="font-creato text-[20px] font-normal leading-[1.1] text-white md:text-[24px]">
            {type}
          </h3>
          <ul className="flex flex-col gap-4 md:gap-0">
            {JOBS.filter((job) => job.type === type).map((job) => (
              <JobRow key={job.slug} job={job} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

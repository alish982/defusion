'use client';

type FilterTabsProps<T extends string> = {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  ariaLabel?: string;
};

export default function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  className = '',
  ariaLabel = 'Filter',
}: FilterTabsProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`scrollbar-hide flex items-center gap-3 overflow-x-auto md:gap-4 ${className}`}
    >
      {options.map((option) => {
        const isActive = option === value;

        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option)}
            className={`flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[8px] border-[1.5px] border-solid px-5 py-2.5 text-[14px] leading-none font-normal tracking-[-0.3125px] transition-colors duration-200 md:px-7 md:py-3 md:text-[16px] ${
              isActive
                ? 'border-white bg-white text-black'
                : 'border-[#1c1c1c] text-white/80 hover:border-[#2e2e2e] hover:text-white'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

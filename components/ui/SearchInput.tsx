import Image from 'next/image';
import type { ComponentPropsWithoutRef } from 'react';

type SearchInputProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  'type' | 'onChange'
> & {
  value: string;
  onChange: (value: string) => void;
  /** Accessible name; defaults to the placeholder. */
  label?: string;
};

export default function SearchInput({
  value,
  onChange,
  placeholder = 'Search',
  label,
  className = '',
  ...props
}: SearchInputProps) {
  return (
    <label
      className={`flex h-10 items-center gap-2 overflow-hidden rounded-lg border border-[rgba(154,159,166,0.1)] bg-white/8 px-[17px] transition-colors focus-within:border-white/30 ${className}`}
    >
      <Image src="/icons/search.svg" alt="" width={16} height={16} aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label ?? placeholder}
        className="min-w-0 flex-1 bg-transparent text-[16px] leading-none tracking-[-0.3125px] text-white outline-none placeholder:text-white/40 [&::-webkit-search-cancel-button]:appearance-none"
        {...props}
      />
    </label>
  );
}

"use client";

import { useRouter } from "next/navigation";

type Props = {
  value: string;
  baseParams: Record<string, string>;
};

const options = [
  { value: "featured", label: "Featured first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "newest", label: "Newest arrivals" },
  { value: "name", label: "Name: A to Z" },
];

export function SortSelect({ value, baseParams }: Props) {
  const router = useRouter();

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const params = new URLSearchParams(baseParams);
    if (event.target.value === "featured") params.delete("sort");
    else params.set("sort", event.target.value);
    const query = params.toString();
    router.push(query ? `/products?${query}` : "/products");
  }

  return (
    <label className="inline-flex items-center gap-2 text-xs text-white/50">
      <span className="hidden sm:inline">Sort</span>
      <select value={value} onChange={handleChange} className="field !w-auto !py-2 !text-[13px]">
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-ink-900">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

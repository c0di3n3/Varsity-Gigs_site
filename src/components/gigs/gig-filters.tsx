"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES, CATEGORY_LABELS } from "@/data/gigs";
import type { Category } from "@/types";

interface GigFiltersProps {
  onCategoryChange: (category: string) => void;
  initialCategory: string;
}

export function GigFilters({ onCategoryChange, initialCategory }: GigFiltersProps) {
  const [current, setCurrent] = useState(initialCategory);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const fromUrl = searchParams.get("category");
    if (fromUrl && CATEGORY_LABELS[fromUrl.toLowerCase()]) {
      setCurrent(fromUrl.toLowerCase());
    }
  }, [searchParams]);

  const handleClick = useCallback(
    (category: string) => {
      setCurrent(category);
      onCategoryChange(category);
      const url = new URL(window.location.href);
      if (category === "all") {
        url.searchParams.delete("category");
      } else {
        url.searchParams.set("category", category);
      }
      window.history.replaceState(null, "", url);
      router.refresh();
    },
    [onCategoryChange, router, searchParams]
  );

  const isActive = (catId: string) => current === catId;

  return (
    <div
      className="filters flex flex-wrap gap-[10px] mb-[14px]"
      id="gig-filters"
      role="group"
      aria-label="Filter gigs by category"
    >
      <button
        type="button"
        className={
          "filter-btn min-h-[44px] px-[18px] py-2 rounded-full border border-line bg-white text-teal-dark font-medium transition-all duration-150 " +
          (isActive("all") ? "bg-teal border-teal text-white" : "border-line text-teal-dark")
        }
        data-category="all"
        aria-pressed={isActive("all")}
        onClick={() => handleClick("all")}
      >
        All
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          type="button"
          className={
            "filter-btn min-h-[44px] px-[18px] py-2 rounded-full border border-line bg-white text-teal-dark font-medium transition-all duration-150 " +
            (isActive(cat.id) ? "bg-teal border-teal text-white" : "border-line text-teal-dark")
          }
          data-category={cat.id}
          aria-pressed={isActive(cat.id)}
          onClick={() => handleClick(cat.id)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}

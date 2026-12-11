"use client";

// Shop page controls built on shadcn/ui: the vehicle Make / Model / Year selects (filters sidebar), the
// Sort select (results bar), and the page navigation under the grid.
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";

const MODELS: Record<string, string[]> = {
  Ford: ["Ranger", "Everest"],
  Toyota: ["Hilux", "LandCruiser 70", "LandCruiser 200", "Prado", "Fortuner"],
  Nissan: ["Navara", "Patrol"],
  Mitsubishi: ["Triton", "Pajero"],
  Isuzu: ["D-Max", "MU-X"],
};
const YEARS = Array.from({ length: 15 }, (_, i) => String(2024 - i));

const itemCls = "cursor-pointer rounded-lg py-2 text-[15px]";

function LabeledSelect({
  label,
  value,
  onValueChange,
  options,
  className,
}: {
  label: string;
  value: string;
  onValueChange: (v: string) => void;
  options: string[];
  className?: string;
}) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger
        aria-label={label}
        className={cn(
          "h-auto rounded-[18px] border-0 bg-[#f1f3f6] px-4 py-2.5 text-left shadow-none transition-colors hover:bg-[#e8ebf0] focus:ring-2 focus:ring-[#2b6cc4] focus:ring-offset-0 data-[state=open]:bg-[#e8ebf0] [&>span]:line-clamp-none",
          className,
        )}
      >
        <span className="!flex min-w-0 flex-col items-start">
          <span className="text-xs text-[#5b6470]">{label}</span>
          <span className="truncate text-[15px] font-medium text-[#1b1f24]">
            <SelectValue />
          </span>
        </span>
      </SelectTrigger>
      <SelectContent className="rounded-xl border-[#e1e5eb] p-1 shadow-lg">
        {options.map((o) => (
          <SelectItem key={o} value={o} className={itemCls}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function VehicleSelects() {
  const [make, setMake] = useState("Toyota");
  const [model, setModel] = useState("Hilux");
  const [year, setYear] = useState("2018");
  return (
    <div className="flex flex-col gap-2.5">
      <LabeledSelect
        label="Make"
        value={make}
        onValueChange={(m) => {
          setMake(m);
          setModel(MODELS[m][0]);
        }}
        options={Object.keys(MODELS)}
      />
      <div className="flex gap-2.5">
        <LabeledSelect label="Model" value={model} onValueChange={setModel} options={MODELS[make]} className="flex-1" />
        <LabeledSelect label="Year" value={year} onValueChange={setYear} options={YEARS} className="flex-1" />
      </div>
    </div>
  );
}

export function SortSelect({ className }: { className?: string }) {
  const [sort, setSort] = useState("newest");
  return (
    <Select value={sort} onValueChange={setSort}>
      <SelectTrigger
        aria-label="Sort"
        className={cn(
          "h-12 w-auto min-w-[230px] gap-3 rounded-full border-0 bg-white px-5 shadow-none transition-colors hover:bg-[#f7f9fb] focus:ring-2 focus:ring-[#2b6cc4] focus:ring-offset-0",
          className,
        )}
      >
        <span className="!flex items-center gap-2 text-[15px]">
          <span className="text-sm text-[#5b6470]">Sort</span>
          <span className="font-medium text-[#1b1f24]">
            <SelectValue />
          </span>
        </span>
      </SelectTrigger>
      <SelectContent align="end" className="rounded-xl border-[#e1e5eb] p-1 shadow-lg">
        <SelectItem value="newest" className={itemCls}>
          Newest first
        </SelectItem>
        <SelectItem value="price-asc" className={itemCls}>
          Price: low to high
        </SelectItem>
        <SelectItem value="price-desc" className={itemCls}>
          Price: high to low
        </SelectItem>
        <SelectItem value="fit" className={itemCls}>
          Best fit first
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

const PAGE_COUNT = 8;

export function ShopPagination() {
  const [page, setPage] = useState(1);
  const go = (p: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    setPage(Math.min(PAGE_COUNT, Math.max(1, p)));
  };
  const shown = page <= 3 ? [1, 2, 3, 4] : page >= PAGE_COUNT - 2 ? [1, PAGE_COUNT - 3, PAGE_COUNT - 2, PAGE_COUNT - 1] : [1, page - 1, page, page + 1];
  const pages = Array.from(new Set([...shown, PAGE_COUNT])).sort((a, b) => a - b);
  const pill = "h-11 rounded-full text-[15px] font-medium no-underline text-[#1b1f24] hover:text-[#1b1f24]";
  return (
    <Pagination className="mt-6">
      <PaginationContent className="max-w-full flex-wrap justify-center gap-1.5 rounded-full bg-white p-1.5 shadow-[0_10px_30px_-18px_rgba(15,18,22,0.35)] max-sm:rounded-3xl">
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={go(page - 1)}
            aria-disabled={page === 1}
            className={cn(pill, "px-4 hover:bg-[#f1f3f6] max-sm:px-3 max-sm:[&>span]:hidden", page === 1 && "pointer-events-none opacity-40")}
          />
        </PaginationItem>
        {pages.map((p, i) => (
          <PaginationItem key={p} className="flex items-center gap-1.5">
            {i > 0 && p - pages[i - 1] > 1 ? <PaginationEllipsis className="text-[#6b7480]" /> : null}
            <PaginationLink
              href="#"
              isActive={p === page}
              onClick={go(p)}
              className={cn(
                pill,
                "w-11",
                p === page
                  ? "border-0 bg-[#1b1f24] text-white shadow-none hover:bg-[#1b1f24] hover:text-white"
                  : "hover:bg-[#f1f3f6]",
              )}
            >
              {p}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={go(page + 1)}
            aria-disabled={page === PAGE_COUNT}
            className={cn(pill, "px-4 hover:bg-[#f1f3f6] max-sm:px-3 max-sm:[&>span]:hidden", page === PAGE_COUNT && "pointer-events-none opacity-40")}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

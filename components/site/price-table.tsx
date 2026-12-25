import type { PriceItem } from "@/content/pricing";
import { cn } from "@/lib/utils";

/** Plain list of services and their prices, for town pages. */
export function PriceTable({ items, className }: { items: PriceItem[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-line rounded-lg border border-line bg-cream", className)}>
      {items.map((i) => (
        <li key={i.id} className="flex items-baseline justify-between gap-6 px-5 py-4">
          <span className="text-lg font-semibold text-ink">{i.name}</span>
          <span className="text-right">
            <span className="font-heading text-xl font-extrabold whitespace-nowrap text-green tabular-nums">
              {i.headline.prefix && `${i.headline.prefix} `}
              {i.headline.amount}
            </span>
            <span className="block text-sm text-muted-ink">{i.headline.label}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

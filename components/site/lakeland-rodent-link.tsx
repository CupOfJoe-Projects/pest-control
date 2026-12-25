import Link from "next/link";
import { LAKELAND_RODENT_PATH } from "@/content/lakeland";
import { cn } from "@/lib/utils";

/** Points rodent readers to the Lakeland page. Shown on the rodent service, rat, and mouse pages. */
export function LakelandRodentLink({ className }: { className?: string }) {
  return (
    <p className={cn("text-lg text-ink", className)}>
      Close to where we started? See our page on{" "}
      <Link href={LAKELAND_RODENT_PATH} className="font-semibold text-green underline underline-offset-4">
        rodent control in Lakeland
      </Link>
      .
    </p>
  );
}

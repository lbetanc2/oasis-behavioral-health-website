import { cn } from "@/lib/utils";

/**
 * Eases the white menu bar into the teal opening band under it. Goes inside the band, before its
 * content, and stays within the band's top padding.
 */
export function HeaderFade() {
  return (
    <div
      aria-hidden
      data-testid="teal-fade"
      className="pointer-events-none absolute inset-x-0 top-0 h-[min(var(--fade-size),3.5rem)] rotate-180 fade-into-card lg:h-(--fade-size)"
    />
  );
}

/**
 * Softens the edge of a teal band. Place it right before or after the band: it takes no room and
 * lies over the neighbouring section's padding, so that section keeps at least `--fade-size` of it.
 */
export function TealFade({ edge }: { edge: "above" | "below" }) {
  return (
    <div aria-hidden className="pointer-events-none relative z-10 h-0">
      <div
        data-testid="teal-fade"
        className={cn(
          "absolute inset-x-0 h-(--fade-size)",
          edge === "above" ? "bottom-0 teal-fade-up" : "top-0 teal-fade-down",
        )}
      />
    </div>
  );
}

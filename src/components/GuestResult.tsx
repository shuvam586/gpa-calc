import type { ReactNode, Ref } from "react";
import { Plate, Seal } from "@/components/plate";
import { cn } from "@/lib/utils";

type GuestResultProps = {
    label: string,
    value: string,
    credits: string | null,
    stale: boolean,
    message: string | null,
    action: ReactNode,
    className?: string,
    ref?: Ref<HTMLDivElement>,
}

/**
 * The guest calculators' result, printed as a plate: the figure at display size,
 * the seal carrying how many credits it counted, and the action that computes it.
 */
function GuestResult({ label, value, credits, stale, message, action, className, ref }: GuestResultProps) {
    return (
        <div ref={ref} className={cn("scroll-mb-6 scroll-mt-6", className)}>
            <Plate marks={3} className="border border-border bg-card/70 px-5 pt-5 pb-6">
                <span className="label-caps">{label}</span>
                {credits && <Seal value={credits} unit="credits" ring="counted credits" className="absolute -right-3 -bottom-10 size-[84px] sm:-right-10" />}
                <p aria-live="polite" className="mt-2 min-h-[6.5rem]">
                    <span
                        key={value}
                        data-reveal
                        className={cn(
                            "figure block text-[clamp(5rem,26vw,7.5rem)] leading-none font-normal tracking-[-0.04em] transition-opacity duration-300",
                            stale && "opacity-35",
                            value === "–" && "text-border",
                        )}
                    >
                        {value}
                    </span>
                </p>
                <p className="mt-3 min-h-5 pr-20 text-sm text-muted-foreground" aria-live="polite">
                    {message ?? (stale ? "inputs changed. look up again to update." : value === "–" ? "fill in a row or two, then look up." : " ")}
                </p>
            </Plate>
            {/* Desktop keeps the action under the plate; phones use the pinned bar on the page. */}
            <div className="mt-14 hidden lg:block">{action}</div>
        </div>
    );
}

export default GuestResult;

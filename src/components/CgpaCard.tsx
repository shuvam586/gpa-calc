import type { ReactNode } from "react";
import { Plate, Seal } from "@/components/plate";
import { cn } from "@/lib/utils";

type cgPlateType = {
    cg: string,
    creds: string,
    /** The progression chart, printed inside the plate under the figure. */
    children?: ReactNode,
}

/** The CGPA, printed as the app's main plate; the seal carries its credit weight. */
function CgpaCard({ cg, creds, children }: cgPlateType) {
    return (
        <Plate marks={3} className="border border-border bg-card/70 px-5 pt-5 pb-14 sm:px-7">
            <span className="label-caps">cgpa · to date</span>
            <Seal value={creds} unit="credits" ring="10-point scale" className="absolute -right-3 -bottom-11 sm:-right-11" />
            <p className="mt-2">
                <span key={cg} data-reveal className={cn("figure block text-[clamp(3.75rem,18vw,5.5rem)] leading-[0.9] font-normal tracking-[-0.04em]", cg === "–" && "text-border")}>
                    {cg}
                </span>
            </p>
            {children && <div className="mt-8 border-t border-border pt-5">{children}</div>}
        </Plate>
    )
}

export default CgpaCard;

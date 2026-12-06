import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** The open semester's heading: its name at display size, SGPA and credits, and its edit control. */
function SgpaCard({ name, sgpa, creds, onEdit }: { name: string, sgpa: string, creds: string, onEdit: () => void }) {
    return (
        <div className="flex items-end justify-between gap-4 border-b border-foreground pb-4">
            <div className="min-w-0">
                <h2 className="text-[clamp(2rem,8vw,3rem)] leading-none font-normal tracking-[-0.03em] break-words">{name}</h2>
                <p className="label-caps mt-3 text-muted-foreground">
                    sgpa <span className="figure text-foreground">{sgpa}</span> · <span className="figure text-foreground">{creds}</span> credits
                </p>
            </div>
            <Button variant="outline" size="sm" onClick={onEdit} aria-label={`edit ${name}`}>
                <Pencil aria-hidden />
                edit
            </Button>
        </div>
    )
}

type CourseRowProps = {
    name: string,
    credits: string,
    grade: string,
    onClick: () => void,
}

/** A course as a hairline row: credits | name | grade. The whole row opens the editor. */
export function CourseRow({ name, credits, grade, onClick }: CourseRowProps) {
    const awaiting = grade.trim() === "";
    return (
        <button
            type="button"
            onClick={onClick}
            className={cn(
                "group grid min-h-16 w-full grid-cols-[3rem_1fr_4.5rem] items-center gap-3 border-b border-border px-1 text-left",
                "outline-none transition-colors duration-150 hover:bg-accent/60 focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-ring",
            )}
        >
            <span className="figure text-xl">{credits.trim() ? credits : "–"}</span>
            <span className="min-w-0 break-words transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-1">{name}</span>
            {awaiting
                ? <span className="label-caps justify-self-end text-muted-foreground">awaiting</span>
                : <span className="justify-self-end pr-2 text-3xl leading-none">{grade}</span>}
        </button>
    )
}

export default SgpaCard;

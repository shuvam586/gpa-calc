import { Input } from "./ui/input";

export type CgRow = { gpa: string, credits: string }

/** One semester row of the guest CGPA sheet: row number, gpa, credits. */
function CgItem({ index, item, invalid, onChange }: { index: number, item: CgRow, invalid?: boolean, onChange: (index: number, field: keyof CgRow, value: string) => void }) {
    return (
        <div className="grid grid-cols-[2.25rem_1fr_1fr] items-center gap-3 border-b border-border py-2.5">
            <span className="figure label-caps text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
            <Input
                placeholder="gpa" inputMode="decimal" autoComplete="off"
                aria-label={`semester ${index + 1} gpa`} aria-invalid={invalid || undefined}
                value={item.gpa} onChange={(e) => onChange(index, "gpa", e.target.value)}
            />
            <Input
                placeholder="credits" inputMode="decimal" autoComplete="off"
                aria-label={`semester ${index + 1} credits`} aria-invalid={invalid || undefined}
                value={item.credits} onChange={(e) => onChange(index, "credits", e.target.value)}
            />
        </div>
    )
}

export default CgItem;

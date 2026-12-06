import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CREDIT_OPTIONS, GRADES } from "@/lib/grades"

export type SemRow = { grade: string, credits: string }

/** One course row of the guest SGPA sheet: row number, grade, credits. */
export function SemItem({ index, item, onChange }: { index: number, item: SemRow, onChange: (index: number, field: keyof SemRow, value: string) => void }) {
    return (
        <div className="grid grid-cols-[2.25rem_1fr_1fr] items-center gap-3 border-b border-border py-2.5">
            <span className="figure label-caps text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
            <Select
                value={item.grade}
                onValueChange={(val) => onChange(index, "grade", val)}
            >
                <SelectTrigger className="w-full" aria-label={`course ${index + 1} grade`}>
                    <SelectValue placeholder="grade" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectItem value=" ">grade</SelectItem>
                        {GRADES.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                    </SelectGroup>
                </SelectContent>
            </Select>

            <Select
                value={item.credits}
                onValueChange={(val) => onChange(index, "credits", val)}
            >
                <SelectTrigger className="w-full" aria-label={`course ${index + 1} credits`}>
                    <SelectValue placeholder="credits" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectItem value=" ">credits</SelectItem>
                        {CREDIT_OPTIONS.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    )
}

export default SemItem;

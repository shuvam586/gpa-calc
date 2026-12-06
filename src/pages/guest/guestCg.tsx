import CgItem, { type CgRow } from "@/components/CgItem";
import GuestResult from "@/components/GuestResult";
import PageTitle from "@/components/PageTitle";
import { Button } from "@/components/ui/button";
import { formatCredits, formatGpa } from "@/lib/grades";
import { revealResult } from "@/lib/utils";

import { useRef, useState } from "react";

const NUM_ITEMS = 8

const isEmpty = (row: CgRow) => row.gpa.trim() === "" && row.credits.trim() === ""

/** A filled row counts only with a GPA on the 10-point scale and positive credits. */
function isValid(row: CgRow) {
    if (row.gpa.trim() === "" || row.credits.trim() === "") return false
    const gpa = Number(row.gpa), credits = Number(row.credits)
    return Number.isFinite(gpa) && gpa >= 0 && gpa <= 10 && Number.isFinite(credits) && credits > 0
}

function GuestCg() {
    const [cgpa, setCgpa] = useState<string>("–")
    const [credits, setCredits] = useState<string | null>(null)
    const [stale, setStale] = useState(false)
    const [message, setMessage] = useState<string | null>(null)
    const [invalidRows, setInvalidRows] = useState<Set<number>>(new Set())
    const resultRef = useRef<HTMLDivElement>(null)

    const [selections, setSelections] = useState<CgRow[]>(
        Array.from({ length: NUM_ITEMS }, () => ({ gpa: "", credits: "" }))
    )

    const handleChange = (index: number, field: keyof CgRow, value: string) => {
        setSelections(prev => prev.map((row, i) => i === index ? { ...row, [field]: value } : row))
        if (cgpa !== "–") setStale(true)
        setMessage(null)
        setInvalidRows(prev => { const next = new Set(prev); next.delete(index); return next })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const invalid = new Set(selections.flatMap((row, i) => !isEmpty(row) && !isValid(row) ? [i] : []))
        const rows = selections.filter(isValid)
        const total = rows.reduce((sum, r) => sum + Number(r.credits), 0)
        const gpa = total > 0 ? rows.reduce((sum, r) => sum + Number(r.gpa) * Number(r.credits), 0) / total : null

        setInvalidRows(invalid)
        setCgpa(formatGpa(gpa))
        setCredits(gpa === null ? null : formatCredits(total))
        setStale(false)
        setMessage(
            invalid.size > 0 ? "some rows were skipped: gpa must be 0–10 and credits more than 0."
            : gpa === null ? "enter a gpa and credits for at least one semester."
            : null
        )
        revealResult(resultRef.current)
    }

    return (
        <form onSubmit={handleSubmit} className="mx-auto min-h-dvh max-w-[1200px] px-5 pb-16 sm:px-8">
            <PageTitle title="cumulative gpa" backTo="/guest" trail="guest · cgpa" />

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
                <section aria-label="semesters" className="lg:col-span-7">
                    <div className="grid grid-cols-[2.25rem_1fr_1fr] gap-3 border-b border-foreground pb-2 label-caps">
                        <span>sem</span><span>gpa</span><span>credits</span>
                    </div>
                    {selections.map((item, index) => (
                        <CgItem key={index} index={index} item={item} invalid={invalidRows.has(index)} onChange={handleChange} />
                    ))}
                </section>

                <aside className="lg:col-span-4 lg:col-start-9">
                    <GuestResult
                        ref={resultRef}
                        className="mt-4 mb-12 lg:sticky lg:top-10 lg:mt-0"
                        label="cgpa"
                        value={cgpa}
                        credits={credits}
                        stale={stale}
                        message={message}
                        action={<Button type="submit" size="lg" className="w-full">look up</Button>}
                    />
                </aside>
            </div>

            {/* On phones "look up" stays under the thumb. */}
            <div className="sticky bottom-0 z-10 -mx-5 mt-10 bg-gradient-to-t from-background from-60% to-transparent px-5 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))] sm:-mx-8 sm:px-8 lg:hidden">
                <Button type="submit" size="lg" className="w-full">look up</Button>
            </div>
        </form>
    )
}

export default GuestCg;

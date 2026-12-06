import SemItem, { type SemRow } from "@/components/SemItem";
import GuestResult from "@/components/GuestResult";
import PageTitle from "@/components/PageTitle";
import { Button } from "@/components/ui/button";
import { computeGpa, countedCredits, formatCredits, formatGpa } from "@/lib/grades";
import { revealResult } from "@/lib/utils";

import { useRef, useState } from "react";

const NUM_ITEMS = 10

function GuestSem() {
    const [sgpa, setSgpa] = useState<string>("–")
    const [credits, setCredits] = useState<string | null>(null)
    const [stale, setStale] = useState(false)
    const [message, setMessage] = useState<string | null>(null)
    const resultRef = useRef<HTMLDivElement>(null)

    const [selections, setSelections] = useState<SemRow[]>(
        Array.from({ length: NUM_ITEMS }, () => ({ grade: " ", credits: " " }))
    )

    const handleChange = (index: number, field: keyof SemRow, value: string) => {
        setSelections(prev => prev.map((row, i) => i === index ? { ...row, [field]: value } : row))
        if (sgpa !== "–") setStale(true)
        setMessage(null)
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const gpa = computeGpa(selections)
        setSgpa(formatGpa(gpa))
        setCredits(gpa === null ? null : formatCredits(countedCredits(selections)))
        setStale(false)
        setMessage(gpa === null ? "pick a grade and credits for at least one course." : null)
        revealResult(resultRef.current)
    }

    return (
        <form onSubmit={handleSubmit} className="mx-auto min-h-dvh max-w-[1200px] px-5 pb-16 sm:px-8">
            <PageTitle title="semester gpa" backTo="/guest" trail="guest · sgpa" />

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
                <section aria-label="courses" className="lg:col-span-7">
                    <div className="grid grid-cols-[2.25rem_1fr_1fr] gap-3 border-b border-foreground pb-2 label-caps">
                        <span>no.</span><span>grade</span><span>credits</span>
                    </div>
                    {selections.map((item, index) => (
                        <SemItem key={index} index={index} item={item} onChange={handleChange} />
                    ))}
                </section>

                <aside className="lg:col-span-4 lg:col-start-9">
                    <GuestResult
                        ref={resultRef}
                        className="mt-4 mb-12 lg:sticky lg:top-10 lg:mt-0"
                        label="sgpa"
                        value={sgpa}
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

export default GuestSem;

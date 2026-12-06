import PageTitle from "@/components/PageTitle";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { CSSProperties } from "react";

const routes = [
    { to: "/guest/sgpa", name: "sgpa", label: "semester gpa", note: "pick a grade and credits for each course in one semester." },
    { to: "/guest/cgpa", name: "cgpa", label: "cumulative gpa", note: "combine semesters you already have a gpa for." },
];

function GuestHome () {
    return (
        <div className="mx-auto min-h-dvh max-w-[1200px] px-5 sm:px-8">
            <PageTitle title="quick check" backTo="/login" backLabel="sign in" trail="guest · nothing saved" />

            <nav aria-label="calculators" className="border-t border-foreground lg:ml-[41.666%]">
                {routes.map((r, i) => (
                    <Link
                        key={r.to}
                        to={r.to}
                        data-reveal
                        style={{ "--i": i + 1 } as CSSProperties}
                        className="group grid grid-cols-[1fr_auto] items-end gap-x-4 gap-y-2 border-b border-border py-7 outline-none transition-colors hover:bg-accent/60 focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-ring sm:px-3"
                    >
                        <span className="text-[clamp(3rem,15vw,6rem)] leading-[0.85] tracking-[-0.04em] uppercase">{r.name}</span>
                        <ArrowUpRight aria-hidden className="mb-2 size-7 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.25} />
                        <span className="col-span-2 grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-6">
                            <span className="label-caps pt-1">{r.label}</span>
                            <span className="text-muted-foreground">{r.note}</span>
                        </span>
                    </Link>
                ))}
            </nav>

            <div aria-hidden className="dot-matrix mt-10 h-24 w-40 opacity-80 lg:ml-[41.666%]" />
        </div>
    )
}

export default GuestHome;

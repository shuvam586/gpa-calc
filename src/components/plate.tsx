import { useId, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A crosshair registration mark, drawn at a plate corner. */
function RegistrationMark({ className, style }: { className?: string, style?: CSSProperties }) {
    return (
        <svg aria-hidden viewBox="0 0 17 17" className={cn("registration-mark absolute size-[17px] text-foreground", className)} style={style}>
            <path d="M8.5 0v17M0 8.5h17" stroke="currentColor" strokeWidth="1" fill="none" />
            <circle cx="8.5" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
    );
}

/** A printed plate: content registered by crosshairs at its corners. */
export function Plate({ children, className, marks = 4 }: { children: ReactNode, className?: string, marks?: 3 | 4 }) {
    return (
        <div className={cn("relative", className)}>
            <RegistrationMark className="-left-2 -top-2" style={{ "--i": 0 } as CSSProperties} />
            <RegistrationMark className="-right-2 -top-2" style={{ "--i": 1 } as CSSProperties} />
            <RegistrationMark className="-left-2 -bottom-2" style={{ "--i": 2 } as CSSProperties} />
            {marks === 4 && <RegistrationMark className="-right-2 -bottom-2" style={{ "--i": 3 } as CSSProperties} />}
            {children}
        </div>
    );
}

/**
 * The seal: a periwinkle stamp whose text ring turns slowly. The centre carries
 * a real figure; the ring repeats what it means.
 */
export function Seal({ value, unit, ring, className }: { value: string, unit: string, ring: string, className?: string }) {
    const id = useId().replace(/:/g, "");
    const text = `${ring} · ${ring} · `;
    return (
        <div
            className={cn(
                "group relative grid size-[92px] place-items-center rounded-full bg-seal text-seal-ink",
                "transition-transform duration-[600ms] ease-[var(--ease-out-expo)] hover:-translate-y-1",
                className,
            )}
        >
            <svg aria-hidden viewBox="0 0 100 100" className="seal-ring absolute inset-0 size-full">
                <defs>
                    <path id={id} d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0" />
                </defs>
                <text className="fill-current font-mono uppercase" style={{ fontSize: 7.4, letterSpacing: "0.16em" }}>
                    <textPath href={`#${id}`} textLength="242">{text}</textPath>
                </text>
            </svg>
            <span className="relative grid place-items-center leading-none">
                <span className="figure text-[22px] font-medium tracking-[-0.02em]">{value}</span>
                <span className="label-caps mt-1 text-[8px]">{unit}</span>
            </span>
        </div>
    );
}

/** The 56px bar of mono tokens that opens every screen. */
export function TokenBar({ children, className }: { children: ReactNode, className?: string }) {
    return (
        <header className={cn("flex h-14 items-center justify-between gap-4 border-b border-border px-5 label-caps", className)}>
            {children}
        </header>
    );
}

import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { TokenBar } from "@/components/plate";
import { cn } from "@/lib/utils";

/**
 * The guest screens' shell: a token bar with a back link (the installed app has
 * no browser back button), then the page title set large and left-aligned.
 */
function PageTitle({ title, backTo, backLabel = "back", trail, className }: { title: string, backTo?: string, backLabel?: string, trail?: string, className?: string }) {
    return (
        <div className={cn("flex flex-col", className)}>
            <TokenBar className="-mx-5 sm:-mx-8">
                {backTo ? (
                    <Link
                        to={backTo}
                        className="press -ml-2 inline-flex h-11 items-center gap-2 px-2 outline-none focus-visible:outline-[1.5px] focus-visible:outline-ring"
                    >
                        <ArrowLeft className="size-4" aria-hidden />
                        {backLabel}
                    </Link>
                ) : <span>gpa-calc</span>}
                {trail && <span className="text-muted-foreground">{trail}</span>}
            </TokenBar>
            <h1 data-reveal className="pt-10 pb-8 text-[clamp(2.75rem,12vw,5.25rem)] leading-[0.92] font-normal tracking-[-0.035em] text-balance">
                {title}
            </h1>
        </div>
    );
}

export default PageTitle;

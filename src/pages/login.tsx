import { supabase } from "@/lib/supabaseClient";
import type { Provider } from "@supabase/supabase-js";
import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Plate, TokenBar } from "@/components/plate";
import { GRADE_POINTS } from "@/lib/grades";
import { cn } from "@/lib/utils";

const reveal = (i: number) => ({ "--i": i } as CSSProperties);

function Login() {
    const [pending, setPending] = useState<Provider | null>(null);
    const [error, setError] = useState<string | null>(null);

    const loginWithProvider = async (provider: Provider) => {
        setPending(provider);
        setError(null);
        const { error } = await supabase.auth.signInWithOAuth({
            provider: provider,
            options: { redirectTo: window.location.origin }
        });

        if (error) {
            setPending(null);
            setError(`couldn't start ${provider} sign-in. try again, or continue as a guest.`);
        }
    };

    return (
        <div className="mx-auto flex min-h-dvh max-w-[1200px] flex-col">
            <TokenBar>
                <span>gpa-calc</span>
                <span className="text-muted-foreground">10-point scale</span>
            </TokenBar>

            <main className="grid flex-1 grid-cols-1 gap-12 px-5 pt-10 pb-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-20">
                <section className="lg:col-span-7">
                    <h1 data-reveal style={reveal(0)} className="text-[clamp(3.5rem,17vw,8.5rem)] leading-[0.88] font-normal tracking-[-0.04em]">
                        cgpa<br />calc?!
                    </h1>
                    <p data-reveal style={reveal(1)} className="mt-6 max-w-[34ch] text-lg leading-snug text-muted-foreground">
                        sign in to keep every semester, or check a gpa right now as a guest.
                    </p>

                    {/* The scale every number in the app follows. */}
                    <Plate className="mt-12 max-w-[520px]" marks={3}>
                        <div data-reveal style={reveal(2)} className="grid grid-cols-8 border-y border-border">
                            {Object.entries(GRADE_POINTS).map(([grade, points]) => (
                                <div key={grade} className="flex flex-col items-center gap-1 border-l border-border py-3 first:border-l-0">
                                    <span className="text-xl font-medium">{grade}</span>
                                    <span className="figure label-caps text-muted-foreground">{points}</span>
                                </div>
                            ))}
                        </div>
                    </Plate>
                    <p data-reveal style={reveal(3)} className="label-caps mt-4 text-muted-foreground">grade · points</p>
                </section>

                <section className="flex flex-col justify-end gap-3 lg:col-span-4 lg:col-start-9" aria-label="sign in">
                    <p data-reveal style={reveal(3)} className="label-caps mb-2">sign in</p>
                    <Button data-reveal style={reveal(4)} size="lg" className="w-full justify-between" disabled={pending !== null} onClick={() => loginWithProvider("google")}>
                        {pending === "google" ? "opening google…" : "continue with google"}
                        <ArrowRight aria-hidden />
                    </Button>
                    <Button data-reveal style={reveal(5)} size="lg" variant="outline" className="w-full justify-between" disabled={pending !== null} onClick={() => loginWithProvider("github")}>
                        {pending === "github" ? "opening github…" : "continue with github"}
                        <ArrowRight aria-hidden />
                    </Button>

                    <div data-reveal style={reveal(6)} className="mt-6 border-t border-border pt-6">
                        <p className="label-caps mb-3 text-muted-foreground">no account</p>
                        <Link to="/guest" className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "w-full justify-between border border-dashed border-input")}>
                            check a gpa as a guest
                            <ArrowRight aria-hidden />
                        </Link>
                    </div>

                    {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
                </section>
            </main>
        </div>
    );
}

export default Login;

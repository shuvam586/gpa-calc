import { supabase } from "@/lib/supabaseClient";
import { useState, useEffect, useMemo, useCallback, type CSSProperties } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import CgpaCard from "@/components/CgpaCard";
import CgpaProgress, { type ProgressPoint } from "@/components/CgpaProgress";
import SgpaCard, { CourseRow } from "@/components/SgpaCard";
import { TokenBar } from "@/components/plate";
import { CourseDialog, SemesterDialog, type CourseDraft } from "@/components/EditDialogs";
import { LogOut, Plus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { addCourse, addSemester, deleteCourse, deleteSemester, getCourses, getSemesters, updateCourse, updateSemester, type courseInfo, type semInfo } from "@/services/sem";
import { computeGpa, countedCredits, formatCredits, formatGpa } from "@/lib/grades";

type SemDialogState = { open: boolean, mode: "add" | "update", sem?: semInfo };
type CourseDialogState = { open: boolean, mode: "add" | "update", semId: string, course?: courseInfo };


function Home() {
    const [name, setName] = useState<string | null>(null);
    const [semItems, setSemItems] = useState<semInfo[]>([]);
    const [courseItems, setCourseItems] = useState<courseInfo[]>([]);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
    const [activeSem, setActiveSem] = useState<string>("");

    const [semDialog, setSemDialog] = useState<SemDialogState>({ open: false, mode: "add" });
    const [courseDialog, setCourseDialog] = useState<CourseDialogState>({ open: false, mode: "add", semId: "" });

    const navigate = useNavigate();

    const load = useCallback(async () => {
        try {
            const [sems, courses] = await Promise.all([getSemesters(), getCourses()]);
            setSemItems(sems);
            setCourseItems(courses);
            setStatus("ready");
        } catch {
            setStatus("error");
        }
    }, []);

    useEffect(() => {
        const checkAuth = async () => {
            const { data: { session } } = await supabase.auth.getSession();

            if (!session) {
                navigate("/login");
                return;
            }

            const meta = session.user.user_metadata;
            setName(meta.full_name || meta.name || meta.preferred_username || null);
            load();
        }

        checkAuth();
    }, [navigate, load]);

    // Newest semester first; sorted copies so state is never mutated during render.
    const semesters = useMemo(
        () => [...semItems].sort((a, b) => b.created_at.localeCompare(a.created_at)),
        [semItems],
    );

    // Courses whose semester is gone must not count toward the CGPA.
    const liveCourses = useMemo(() => {
        const ids = new Set(semItems.map(s => s.id));
        return courseItems.filter(c => ids.has(c.sem));
    }, [semItems, courseItems]);

    const coursesBySem = useMemo(() => {
        const map = new Map<string, courseInfo[]>();
        for (const c of [...liveCourses].sort((a, b) => a.created_at.localeCompare(b.created_at))) {
            map.set(c.sem, [...(map.get(c.sem) ?? []), c]);
        }
        return map;
    }, [liveCourses]);

    // The CGPA as it stood after each semester, oldest first. A semester with no
    // graded courses yet adds no point: the CGPA did not move.
    const progression = useMemo<ProgressPoint[]>(() => {
        const points: ProgressPoint[] = [];
        const toDate: courseInfo[] = [];
        for (const s of [...semesters].reverse()) {
            toDate.push(...(coursesBySem.get(s.id) ?? []));
            const gpa = computeGpa(toDate);
            if (gpa !== null && (coursesBySem.get(s.id) ?? []).some(c => computeGpa([c]) !== null)) {
                points.push({ id: s.id, name: s.name, cgpa: gpa, credits: countedCredits(toDate) });
            }
        }
        return points;
    }, [semesters, coursesBySem]);

    // Keep a valid tab selected as semesters come and go.
    useEffect(() => {
        if (semesters.length && !semesters.some(s => s.id === activeSem)) {
            setActiveSem(semesters[0].id);
        }
    }, [semesters, activeSem]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate("/login");
    };

    const editingSem = semDialog.sem;
    const editingCourse = courseDialog.course;
    const courseInitial = useMemo<CourseDraft | undefined>(
        () => editingCourse ? { name: editingCourse.name, grade: editingCourse.grade, credits: editingCourse.credits } : undefined,
        [editingCourse],
    );
    const courseSemName = semItems.find(s => s.id === courseDialog.semId)?.name ?? "";

    const loading = status === "loading";
    const reveal = (i: number) => ({ "--i": i } as CSSProperties);
    const openAddSemester = () => setSemDialog({ open: true, mode: "add" });

    return (
        <div className="mx-auto min-h-dvh max-w-[1200px]">
            <TokenBar>
                <span className="truncate normal-case tracking-[0.04em] text-[13px] font-sans">
                    {name ? `hello ${name.toLowerCase()} 👋` : "hello 👋"}
                </span>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="-mr-3 h-11">
                    <LogOut aria-hidden />
                    log out
                </Button>
            </TokenBar>

            <div className="grid grid-cols-1 gap-12 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-8">
                <aside data-reveal style={reveal(0)} className="mb-6 lg:col-span-5 lg:mb-0">
                    <div className="lg:sticky lg:top-12">
                        <CgpaCard
                            cg={loading ? "–" : formatGpa(computeGpa(liveCourses))}
                            creds={loading ? "–" : formatCredits(countedCredits(liveCourses))}
                        >
                            {status === "ready" && progression.length > 0 && <CgpaProgress points={progression} />}
                        </CgpaCard>
                    </div>
                </aside>

                <main className="min-w-0 lg:col-span-6 lg:col-start-7">
                    {status === "error" && (
                        <div role="alert" className="flex items-center justify-between gap-4 border border-destructive px-4 py-3">
                            <p className="text-sm">couldn't load your semesters. check your connection.</p>
                            <Button variant="outline" size="sm" onClick={() => { setStatus("loading"); load(); }}>retry</Button>
                        </div>
                    )}

                    {loading && (
                        <div aria-busy className="grid gap-3">
                            <p className="label-caps text-muted-foreground">loading your semesters…</p>
                            <div className="dot-matrix h-40 opacity-60" />
                        </div>
                    )}

                    {status === "ready" && semesters.length === 0 && (
                        <div data-reveal style={reveal(1)} className="grid gap-6">
                            <div aria-hidden className="dot-matrix h-28" />
                            <h2 className="text-[clamp(2rem,8vw,3rem)] leading-none tracking-[-0.03em]">no semesters yet</h2>
                            <p className="max-w-[38ch] text-muted-foreground">add your first semester, then its courses. your cgpa fills in on the plate as grades come in.</p>
                            <Button size="lg" className="justify-self-start" onClick={openAddSemester}>
                                <Plus aria-hidden />
                                add semester
                            </Button>
                        </div>
                    )}

                    {status === "ready" && semesters.length > 0 && (
                        <Tabs value={activeSem} onValueChange={setActiveSem} className="gap-0">
                            <div data-reveal style={reveal(1)} className="flex items-stretch border-b border-border">
                                <TabsList aria-label="semesters" className="edge-fade h-auto flex-1 snap-x snap-mandatory justify-start overflow-x-auto rounded-none bg-transparent p-0 pr-10">
                                    {semesters.map((s) => (
                                        <TabsTrigger
                                            key={s.id}
                                            value={s.id}
                                            className="h-auto min-w-[112px] flex-none snap-start flex-col items-start gap-1 rounded-none border-0 border-r border-r-border border-b-2 border-b-transparent px-3 pt-2 pb-3 text-muted-foreground shadow-none transition-colors hover:text-foreground data-[state=active]:border-b-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none dark:data-[state=active]:bg-transparent dark:data-[state=active]:border-b-foreground"
                                        >
                                            <span className="label-caps max-w-[9rem] truncate normal-case tracking-[0.04em]">{s.name}</span>
                                            <span className="figure text-2xl leading-none font-normal tracking-[-0.02em]">
                                                {formatGpa(computeGpa(coursesBySem.get(s.id) ?? []))}
                                            </span>
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                                <div className="flex items-center border-l border-border pl-2">
                                    <Button variant="ghost" size="icon" aria-label="add semester" onClick={openAddSemester}>
                                        <Plus aria-hidden />
                                    </Button>
                                </div>
                            </div>

                            {semesters.map((s) => {
                                const courses = coursesBySem.get(s.id) ?? [];
                                return (
                                    <TabsContent key={s.id} value={s.id} className="pt-10">
                                        <div data-reveal style={reveal(0)}>
                                            <SgpaCard
                                                name={s.name}
                                                sgpa={formatGpa(computeGpa(courses))}
                                                creds={formatCredits(countedCredits(courses))}
                                                onEdit={() => setSemDialog({ open: true, mode: "update", sem: s })}
                                            />
                                        </div>

                                        <div className="mt-6">
                                            <div className="grid grid-cols-[3rem_1fr_4.5rem] gap-3 px-1 pb-2 label-caps text-muted-foreground">
                                                <span>cr</span><span>course</span><span className="justify-self-end pr-2">grade</span>
                                            </div>
                                            <div className="border-t border-border">
                                                {courses.length === 0 && (
                                                    <div className="grid grid-cols-[1fr_auto] items-center gap-6 border-b border-border py-6">
                                                        <p className="text-muted-foreground">no courses in {s.name} yet.</p>
                                                        <div aria-hidden className="dot-matrix h-12 w-24" />
                                                    </div>
                                                )}
                                                {courses.map((c, i) => (
                                                    <div key={c.id} data-reveal style={reveal(i + 1)}>
                                                        <CourseRow
                                                            name={c.name}
                                                            credits={c.credits}
                                                            grade={c.grade}
                                                            onClick={() => setCourseDialog({ open: true, mode: "update", semId: s.id, course: c })}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* On phones the primary action stays under the thumb. */}
                                        <div className="sticky bottom-0 -mx-5 mt-8 bg-gradient-to-t from-background from-60% to-transparent px-5 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))] sm:static sm:mx-0 sm:bg-none sm:p-0">
                                            <Button size="lg" className="w-full sm:w-auto"
                                                onClick={() => setCourseDialog({ open: true, mode: "add", semId: s.id })}>
                                                <Plus aria-hidden />
                                                add course
                                            </Button>
                                        </div>
                                    </TabsContent>
                                );
                            })}
                        </Tabs>
                    )}
                </main>
            </div>

            <SemesterDialog
                open={semDialog.open}
                onOpenChange={(open) => setSemDialog(prev => ({ ...prev, open }))}
                mode={semDialog.mode}
                initialName={editingSem?.name}
                onSave={async (semName) => {
                    if (editingSem) {
                        await updateSemester({ id: editingSem.id, name: semName });
                    } else {
                        const created = await addSemester({ name: semName });
                        if (created?.id) setActiveSem(created.id);
                    }
                    await load();
                }}
                onDelete={editingSem ? async () => { await deleteSemester({ id: editingSem.id }); await load(); } : undefined}
            />

            <CourseDialog
                open={courseDialog.open}
                onOpenChange={(open) => setCourseDialog(prev => ({ ...prev, open }))}
                mode={courseDialog.mode}
                initial={courseInitial}
                semesterName={courseSemName}
                onSave={async (draft) => {
                    if (editingCourse) {
                        await updateCourse({ id: editingCourse.id, ...draft });
                    } else {
                        await addCourse({ sem: courseDialog.semId, ...draft });
                    }
                    await load();
                }}
                onDelete={editingCourse ? async () => { await deleteCourse({ id: editingCourse.id }); await load(); } : undefined}
            />
        </div>
    )
}

export default Home;

import { useEffect, useId, useState, type FormEvent } from "react";
import { Trash } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CREDIT_OPTIONS, GRADES } from "@/lib/grades";

type Mode = "add" | "update";

type DialogShellProps = {
    open: boolean,
    onOpenChange: (open: boolean) => void,
    mode: Mode,
    title: string,
    description: string,
    canSave: boolean,
    onSave: () => Promise<void>,
    deleteTitle?: string,
    deleteDescription?: string,
    onDelete?: () => Promise<void>,
    children: React.ReactNode,
}

/** Shared add/update dialog: one form, pending state, inline error, confirmed delete. */
function EditDialogShell({ open, onOpenChange, mode, title, description, canSave, onSave, deleteTitle, deleteDescription, onDelete, children }: DialogShellProps) {
    const [pending, setPending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (open) { setPending(false); setError(null); }
    }, [open]);

    const run = async (action: () => Promise<void>) => {
        setPending(true);
        setError(null);
        try {
            await action();
            onOpenChange(false);
        } catch {
            setError("couldn't save that. check your connection and try again.");
        } finally {
            setPending(false);
        }
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (canSave && !pending) run(onSave);
    };

    return (
        <Dialog open={open} onOpenChange={(o) => !pending && onOpenChange(o)}>
            <DialogContent>
                <form onSubmit={handleSubmit} className="grid gap-4">
                    <DialogHeader>
                        <DialogTitle className="text-left">{title}</DialogTitle>
                        <DialogDescription className="text-left">{description}</DialogDescription>
                    </DialogHeader>

                    <div className="flex flex-col gap-3">{children}</div>

                    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

                    <DialogFooter className={`flex flex-row ${onDelete ? "!justify-between" : "justify-end"}`}>
                        {onDelete && (
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button type="button" variant="outline" aria-label="delete" disabled={pending}><Trash /></Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>{deleteTitle}</AlertDialogTitle>
                                        <AlertDialogDescription>{deleteDescription}</AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>cancel</AlertDialogCancel>
                                        <AlertDialogAction className={buttonVariants({ variant: "destructive" })} onClick={() => run(onDelete)}>delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        )}
                        <div className="flex flex-row justify-end gap-3">
                            <DialogClose asChild>
                                <Button type="button" variant="outline" className="min-w-20" disabled={pending}>cancel</Button>
                            </DialogClose>
                            <Button type="submit" className="min-w-20" disabled={!canSave || pending}>
                                {pending ? "saving…" : mode}
                            </Button>
                        </div>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

type SemesterDialogProps = {
    open: boolean,
    onOpenChange: (open: boolean) => void,
    mode: Mode,
    initialName?: string,
    onSave: (name: string) => Promise<void>,
    onDelete?: () => Promise<void>,
}

export function SemesterDialog({ open, onOpenChange, mode, initialName = "", onSave, onDelete }: SemesterDialogProps) {
    const id = useId();
    const [name, setName] = useState(initialName);

    useEffect(() => { if (open) setName(initialName); }, [open, initialName]);

    return (
        <EditDialogShell
            open={open} onOpenChange={onOpenChange} mode={mode}
            title={mode === "add" ? "new semester" : "update semester"}
            description={mode === "add" ? "give it a name you'll recognise, like the term and year." : "rename this semester. its courses stay as they are."}
            canSave={name.trim() !== ""}
            onSave={() => onSave(name.trim())}
            deleteTitle={`delete ${initialName}?`}
            deleteDescription="this removes the semester and every course in it from your cgpa. there's no undo."
            onDelete={onDelete}
        >
            <div>
                <Label htmlFor={id} className="label-caps pb-2">name</Label>
                <Input id={id} value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="fall 2025" autoComplete="off" />
            </div>
        </EditDialogShell>
    );
}

export type CourseDraft = { name: string, grade: string, credits: string };

type CourseDialogProps = {
    open: boolean,
    onOpenChange: (open: boolean) => void,
    mode: Mode,
    initial?: CourseDraft,
    semesterName: string,
    onSave: (course: CourseDraft) => Promise<void>,
    onDelete?: () => Promise<void>,
}

const EMPTY_COURSE: CourseDraft = { name: "", grade: "", credits: "" };

export function CourseDialog({ open, onOpenChange, mode, initial = EMPTY_COURSE, semesterName, onSave, onDelete }: CourseDialogProps) {
    const id = useId();
    const [course, setCourse] = useState<CourseDraft>(initial);

    useEffect(() => { if (open) setCourse(initial); }, [open, initial]);

    return (
        <EditDialogShell
            open={open} onOpenChange={onOpenChange} mode={mode}
            title={mode === "add" ? "new course" : "update course"}
            description={mode === "add" ? "leave the grade empty until results are out; it won't count yet." : "change the name, grade or credits. sgpa and cgpa update right away."}
            canSave={course.name.trim() !== ""}
            onSave={() => onSave({ ...course, name: course.name.trim() })}
            deleteTitle={`delete ${initial.name} from ${semesterName}?`}
            deleteDescription="its grade and credits come out of the sgpa and cgpa. there's no undo."
            onDelete={onDelete}
        >
            <div>
                <Label htmlFor={`${id}-name`} className="label-caps pb-2">name</Label>
                <Input id={`${id}-name`} value={course.name} onChange={(e) => setCourse(prev => ({ ...prev, name: e.target.value }))} type="text" placeholder="calculus" autoComplete="off" />
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <Label htmlFor={`${id}-grade`} className="label-caps pb-2">grade</Label>
                    <Select value={course.grade} onValueChange={(val) => setCourse(prev => ({ ...prev, grade: val }))}>
                        <SelectTrigger id={`${id}-grade`} className="w-full">
                            <SelectValue placeholder="grade" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectItem value=" ">no grade yet</SelectItem>
                                {GRADES.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <Label htmlFor={`${id}-credits`} className="label-caps pb-2">credits</Label>
                    <Select value={course.credits} onValueChange={(val) => setCourse(prev => ({ ...prev, credits: val }))}>
                        <SelectTrigger id={`${id}-credits`} className="w-full">
                            <SelectValue placeholder="credits" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectItem value=" ">no credits yet</SelectItem>
                                {CREDIT_OPTIONS.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </EditDialogShell>
    );
}

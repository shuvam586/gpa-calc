import { supabase } from "@/lib/supabaseClient";

export type semInfo = {
    id: string,
    name: string,
    created_at: string,
    user_id: string
}

export type courseInfo = {
    id: string,
    name: string,
    created_at: string,
    user_id: string,
    sem: string,
    credits: string,
    grade: string,
}

// Every call throws on failure so the screen can tell the user instead of
// silently showing stale data.
function check<T>({ data, error }: { data: T, error: unknown }): T {
    if (error) throw error;
    return data;
}

export async function addSemester({ name }: Pick<semInfo, "name">) {
    return check(await supabase.from('semesters').insert({ name }).select().single()) as semInfo;
}

export async function addCourse({ name, sem, credits, grade }: Pick<courseInfo, "name" | "sem" | "credits" | "grade">) {
    check(await supabase.from('courses').insert({ name, sem, credits, grade }));
}

export async function getSemesters() {
    return (check(await supabase.from('semesters').select('*')) ?? []) as semInfo[];
}

export async function getCourses() {
    return (check(await supabase.from('courses').select('*')) ?? []) as courseInfo[];
}

export async function updateSemester({ name, id }: Pick<semInfo, "name" | "id">) {
    check(await supabase.from('semesters').update({ name }).eq("id", id));
}

export async function updateCourse({ id, name, credits, grade }: Pick<courseInfo, "id" | "name" | "credits" | "grade">) {
    check(await supabase.from('courses').update({ name, credits, grade }).eq("id", id));
}

export async function deleteSemester({ id }: Pick<semInfo, "id">) {
    check(await supabase.from('semesters').delete().eq("id", id));
}

export async function deleteCourse({ id }: Pick<courseInfo, "id">) {
    check(await supabase.from('courses').delete().eq("id", id));
}

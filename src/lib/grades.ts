// The grade scale the whole app uses. Every GPA shown must come from here.
export const GRADE_POINTS: Record<string, number> = {
    S: 10,
    A: 9,
    B: 8,
    C: 7,
    D: 6,
    E: 5,
    F: 0,
    N: 0,
};

export const GRADES = Object.keys(GRADE_POINTS);

export const CREDIT_OPTIONS = ["1", "1.5", "2", "3", "4", "5", "20"];

type GradedRow = { grade: string; credits: string };

function isCounted({ grade, credits }: GradedRow) {
    return grade in GRADE_POINTS && Number(credits) > 0;
}

/** Credits that count toward a GPA: rows with both a known grade and credits. */
export function countedCredits(rows: GradedRow[]) {
    return rows.filter(isCounted).reduce((sum, r) => sum + Number(r.credits), 0);
}

/** Credit-weighted GPA, or null when no row has both a grade and credits. */
export function computeGpa(rows: GradedRow[]): number | null {
    const counted = rows.filter(isCounted);
    const credits = counted.reduce((sum, r) => sum + Number(r.credits), 0);
    if (credits === 0) return null;
    const points = counted.reduce((sum, r) => sum + GRADE_POINTS[r.grade] * Number(r.credits), 0);
    return points / credits;
}

export function formatGpa(gpa: number | null) {
    return gpa === null ? "–" : gpa.toFixed(2);
}

export function formatCredits(credits: number) {
    return String(Number(credits.toFixed(1)));
}

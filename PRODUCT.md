# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
The builder and their friends: college students on a 10-point grading scale who want to know where their GPA stands. They mostly open it on a phone, often installed as an app (PWA).

## Product Purpose
A GPA calculator that serves two jobs equally:
- **Quick check (guest mode):** work out an SGPA or CGPA right away, no account needed.
- **Saved history (signed in):** keep every semester and course, and see SGPA and CGPA update as grades come in.

Success means a student gets a correct GPA in a few taps, and signed-in users can come back any time to a history that is up to date.

## Positioning
Small and personal, built around the exact grading scale the group uses, so there is nothing to configure. The same tool handles a one-off check and long-term tracking.

## Operating Context
- Used mainly on phones, as an installed PWA or in a mobile browser.
- Typical moments: when results come out, or when planning which grades are needed for a target.
- Signed-in data lives in Supabase (semesters and courses tables); guest mode needs no account.

## Capabilities and Constraints
- Grade scale: S=10, A=9, B=8, C=7, D=6, E=5, F=0, N=0.
- Signed-in: add, rename and delete semesters; add, edit and delete courses (name, credits, grade); SGPA per semester and overall CGPA.
- Guest: SGPA calculator (`/guest/sgpa`) and CGPA calculator (`/guest/cgpa`).
- Stack: React 19, Vite, Tailwind CSS 4, shadcn/Radix UI components, lucide icons, React Router, Supabase auth and data, vite-plugin-pwa, Google Analytics, deployed on Vercel.
- Undecided: the public product name (currently "gpa-calc" / "cgpa calc?!").

## Evidence on Hand
No testimonials, user counts or press. Future work must not invent any.

## Product Principles
1. Correct numbers first: every GPA shown must follow the grade scale exactly.
2. Phone-first: every flow works one-handed on a small screen.
3. No friction for a quick check: guest mode never asks for sign-in.
4. Saved data is trustworthy: edits and deletes are clear and confirmed.

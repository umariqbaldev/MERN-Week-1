# PR Review Guide (P6)

A review needs at least: one MUST-FIX (blocks merge) and one NIT (does not block).
A good comment names the line and proposes a concrete change.

## Example must-fix (blocks merge)

> **must-fix** — `report.ts` line 14: `const data: any = await res.json()`
> defeats strict mode; everything derived from it is unchecked. Suggest typing
> the boundary instead: `const data = (await res.json()) as ApiUser[];` or
> `unknown` + a guard. Blocking merge on this one since "no any" is an
> acceptance criterion.

## Example nit (does not block)

> **nit** — `report.ts` line 22: this `sort` runs on the original array;
> it works here, but `[...users].sort(...)` would keep the function pure and
> match the style of the rest of the codebase. Fine to ship either way.

## Tone rewrite (same technical content, kinder)

Blunt: "This is wrong, sort mutates."
Better: "Careful — `sort` mutates in place, which bit us in Assignment 1.
Copying first (`[...users].sort(...)`) keeps it pure. Everything else in
this function looks solid."

Checklist for the reviewer: could the author act on every comment without
asking a clarifying question? Is exactly one thing marked as blocking?

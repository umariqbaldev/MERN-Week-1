# MERN-Week-1

## Assignment 3 — Strict TypeScript & generics

The user-insights CLI rebuilt in **strict TypeScript** ("strict": true) with
**no `any` anywhere**. Problems solved: **P1** (warm-up), **P4–P6** (core),
**P7–P8** (challenge).

### How it works

- **Typed API shapes (P1):** `interface ApiUser` / `ApiPost` / `ApiTodo`
  model the jsonplaceholder JSON, including the nested `address.city`.
  A typo like `user.adress` is a compile error. `fetchJson<T>` is the one
  typed boundary where raw JSON enters the program.
- **Generic utility (P4):** `groupBy<T>(items: T[], keyFn: (item: T) =>
  string): Record<string, T[]>` — one implementation reused for
  `ApiPost[]` and demonstrated on `number[]` unchanged. The report's
  `postCount` is built from it (generic and actually used).
- **CLI flag (P5):** `--min-posts=<N>` filters users by
  `postCount >= N`. Default `0` includes everyone; non-numeric input
  prints a clear error to stderr and exits with code 1.
- **Literal union + type guard (P6):** `Status` is derived from an
  `as const` array, so adding a status in one place updates the type
  everywhere; `isStatus(x): x is Status` narrows plain strings safely.
- **No `any` leaks (P7):** boundaries (`JSON.parse`, argv) are typed as
  `unknown` and narrowed with guards like `asNumber` — prove the type
  before using it.
- **DTOs with utility types (P8):** `UserSummary = Pick<ApiUser, ...>` and
  `UserReport = Omit<...> & { postCount }` stay in lockstep with the
  source type.

### Setup & run

```bash
npm install          # installs typescript + @types/node (dev only)
npm run typecheck    # tsc --noEmit — passes with zero errors under strict
npm start            # runs the CLI (Node 22.6+)
npm start -- --min-posts=5     # filters (10 of 10 users — each has 10 posts)
npm start -- --min-posts=11    # keeps 0 users
npm start -- --min-posts=abc   # clear error, exit code 1
```

### Acceptance checks

- `npm run typecheck` clean under `"strict": true`
- Searching the source for `: any` / `as any` finds nothing
- `groupBy` is generic and used by the report
- `--min-posts=abc` exits 1 with a friendly stderr message

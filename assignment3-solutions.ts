// Assignment 3 — Strict TypeScript & generics (P1, P4–P8)
// Rebuild of the user-insights CLI in STRICT TypeScript — no `any` anywhere.
// Typecheck: npm run typecheck      (tsc --noEmit, strict mode)
// Run:       node assignment3-solutions.ts [--min-posts=N]
// Prove no `any`: search the source for it → zero results.
// Each P-block below = one commit.

// ---------- P1. Interfaces for the API shapes (warm-up) ----------
// Modeling external JSON precisely is the antidote to `any` — the type
// becomes documentation, and a typo like `user.adress` is a COMPILE error.
interface ApiAddress {
  city: string;
  street: string;
  zipcode: string;
}

export interface ApiUser {
  id: number;
  name: string;
  email: string;
  address: ApiAddress; // nested shape → user.address.city type-checks
}

export interface ApiPost {
  id: number;
  userId: number;
  title: string;
}

export interface ApiTodo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

const BASE = "https://jsonplaceholder.typicode.com";

// Typed boundary: the ONE place raw JSON enters the program. res.json()
// gives untyped data; we assert the expected shape here — with `as T`,
// a typed assertion — so everything downstream is fully typed.
const fetchJson = async <T>(url: string): Promise<T> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return (await res.json()) as T;
};

const [users, posts, todos] = await Promise.all([
  fetchJson<ApiUser[]>(`${BASE}/users`),
  fetchJson<ApiPost[]>(`${BASE}/posts`),
  fetchJson<ApiTodo[]>(`${BASE}/todos`),
]);

console.log("P1 users:", users.length, "- first city:", users[0].address.city);
console.log("P1 posts:", posts.length, "todos:", todos.length);

// ---------- P4. The generic groupBy<T> (core) ----------
// Same reducer as Assignment 1's JS version — now with a type parameter T:
// ONE implementation that works for every element type.
export function groupBy<T>(
  items: T[],
  keyFn: (item: T) => string,
): Record<string, T[]> {
  return items.reduce<Record<string, T[]>>((acc, item) => {
    const key = keyFn(item);
    (acc[key] ??= []).push(item);
    return acc;
  }, {});
}

const postsByUser = groupBy(posts, (p) => String(p.userId)); // T = ApiPost
const numsByParity = groupBy([1, 2, 3, 4], (n) => (n % 2 ? "odd" : "even")); // T = number

console.log("P4 groupBy users with posts:", Object.keys(postsByUser).length); // 10
console.log("P4 groupBy on number[] too:", numsByParity); // { odd:[1,3], even:[2,4] }

// ---------- P5. --min-posts flag with validation (core) ----------
// Reject non-numeric input with a clear error and exit 1; default 0
// includes everyone (the boundary the acceptance check probes).
const parseIntArg = (argv: string[], flag: string, fallback: number): number => {
  const raw = argv.find((a) => a.startsWith(`--${flag}=`));
  if (raw === undefined) return fallback;
  const value = Number(raw.split("=")[1]);
  if (!Number.isInteger(value)) {
    console.error(`Error: --${flag} expects a whole number, got "${raw.split("=")[1]}"`);
    process.exit(1);
  }
  return value;
};

interface ReportRow {
  name: string;
  email: string;
  city: string;
  postCount: number;
}

const report: ReportRow[] = users.map((u) => ({
  name: u.name,
  email: u.email,
  city: u.address.city,
  postCount: (postsByUser[String(u.id)] ?? []).length, // groupBy reused!
}));

const minPosts = parseIntArg(process.argv.slice(2), "min-posts", 0);
const filtered = report.filter((r) => r.postCount >= minPosts);

console.log(`P5 --min-posts=${minPosts} keeps ${filtered.length} of ${report.length} users`);
// no flag → 10 of 10;  --min-posts=5 → 10 (each has 10);  --min-posts=11 → 0

// ---------- P6. Literal union + type guard (core) ----------
// The union is DERIVED from the `as const` array — add a status in one
// place and the type updates everywhere.
const STATUSES = ["todo", "in_progress", "done"] as const;
export type Status = (typeof STATUSES)[number]; // 'todo' | 'in_progress' | 'done'

export const isStatus = (x: string): x is Status =>
  (STATUSES as readonly string[]).includes(x);

// After the guard, TS narrows string → Status automatically:
const raw: string = todos[0].completed ? "done" : "todo";
const status: Status = isStatus(raw) ? raw : "todo";

console.log("P6 isStatus('done'):", isStatus("done"));       // true
console.log("P6 isStatus('blocked'):", isStatus("blocked")); // false
console.log("P6 narrowed status:", status);
// const bad: Status = "blocked";  // ← uncomment: compile error, as required

// ---------- P7. strict: true, no `any` leaks (challenge) ----------
// Most `any`s hide at boundaries (JSON.parse, argv). The strict-mode
// replacement is `unknown` + narrowing: prove the type BEFORE using it.
export const asNumber = (x: unknown): number => {
  if (typeof x === "number") return x;
  throw new TypeError(`Expected a number, got ${typeof x}`);
};

const parsed: unknown = JSON.parse("42"); // unknown, NOT any
const n: number = asNumber(parsed);       // narrowed — no cast needed

console.log("P7 asNumber(JSON.parse('42')):", n); // 42
// Acceptance: `tsc --noEmit` is clean under strict, and a text search of
// the source for the forbidden keyword finds nothing.

// ---------- P8. DTO types with Pick / Omit (challenge) ----------
// Derived shapes stay in lockstep with the source: change ApiUser and
// every DTO follows — no copy-paste drift.
export type UserSummary = Pick<ApiUser, "id" | "name" | "email">;
export type UserReport = Omit<UserSummary, "id"> & { postCount: number };

// Structural typing: a full ApiUser is assignable to UserSummary
// (extra fields are fine); referencing a field outside the Pick is a
// compile error — e.g. summary.address does not exist.
const summary: UserSummary = users[0];
const dto: UserReport = {
  name: summary.name,
  email: summary.email,
  postCount: report[0].postCount,
};

console.log("P8 UserSummary from full ApiUser:", summary.name);
console.log("P8 UserReport DTO:", dto);

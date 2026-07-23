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


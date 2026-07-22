// Assignment 2 — user-insights-cli (P1, P4–P8)
// Rules: Promise.all (not sequential awaits), array methods only, try/catch.

// ---------- P1. concurrent fetch with Promise.all (warm-up) ----------
const BASE = "https://jsonplaceholder.typicode.com";

//  fetch + parse
// (a network failure THROWS; a 404 does not — res.ok catches that case).
const fetchJson = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
};

// One Promise.all → all three requests run at the same time.
// Sequential awaits would wait 3x as long for independent calls.
const [users, posts, todos] = await Promise.all([
  fetchJson(`${BASE}/users`),
  fetchJson(`${BASE}/posts`),
  fetchJson(`${BASE}/todos`),
]);

console.log("P1 users:", users.length);  // 10
console.log("P1 posts:", posts.length);  // 100
console.log("P1 todos:", todos.length);  // 200


// ---------- P4. per-user report + two-key sort (core) ----------
// Count posts per userId in ONE reduce pass.
const postCountByUser = posts.reduce((acc, p) => {
  acc[p.userId] = (acc[p.userId] ?? 0) + 1;
  return acc;
}, {});

// Join users + counts into the report shape.
const report = users.map((u) => ({
  name: u.name,
  email: u.email,
  city: u.address.city,
  postCount: postCountByUser[u.id] ?? 0,
}));

// postCount DESC, tie-break name ASC.
// || falls through to the name compare when counts are equal.
const sorted = [...report].sort(
  (a, b) => (b.postCount - a.postCount) || a.name.localeCompare(b.name),
);

console.log("P4 sorted (postCount desc, name asc):", sorted.map((r) => r.name));

// ---------- P5. summary stats in one reduce (core) ----------
const stats = report.reduce(
  (acc, r) => ({ users: acc.users + 1, posts: acc.posts + r.postCount }),
  { users: 0, posts: 0 },
);
const avgPostsPerUser = (stats.posts / stats.users).toFixed(2);

console.log("P5 stats:", { ...stats, avgPostsPerUser }); // avg '10.00' (100 ÷ 10)


// ---------- P6. completedTodos + openTodos === totalTodos (core) ----------
const todoStats = users.map((u) => {
  const mine = todos.filter((t) => t.userId === u.id);
  const completed = mine.filter((t) => t.completed).length;
  return { name: u.name, completed, open: mine.length - completed, total: mine.length };
});

console.log("P6 every user: completed + open === total:",
  todoStats.every((s) => s.completed + s.open === s.total)); // true
console.log("P6 every user has 20 todos:",
  todoStats.every((s) => s.total === 20)); // true


  // ---------- P7. try/catch → friendly stderr + exit code 1 (challenge) ----------
// A broken URL can be passed as an argument to trigger the failure path:
//   node assignment2-solutions.mjs https://broken.invalid
// then check the exit code:  echo $LASTEXITCODE   (PowerShell)  →  1
const cliBase = process.argv[2] ?? BASE;
try {
  const check = await fetchJson(`${cliBase}/users`);
  console.log("P7 fetch ok:", check.length, "users (exit code stays 0)");
} catch (err) {
  
  console.error(`Error: could not reach the API (${err.message}).`);
  console.error("Please check the URL or your internet connection.");
  process.exit(1);
}


// ---------- P8. aligned table without a library (challenge) ----------
const rows = sorted.map((r) => ({ name: r.name, city: r.city, posts: String(r.postCount) }));
const header = { name: "NAME", city: "CITY", posts: "POSTS" };

// Column width = widest cell (including the header) — a reduce via Math.max.
const width = (key) => Math.max(header[key].length, ...rows.map((r) => r[key].length));
const w = { name: width("name"), city: width("city"), posts: width("posts") };

// Text columns left-aligned (padEnd), numeric column right-aligned (padStart).
const line = (r) =>
  `${r.name.padEnd(w.name)}  ${r.city.padEnd(w.city)}  ${r.posts.padStart(w.posts)}`;

console.log("\nP8 report table:");
console.log(line(header));
console.log(rows.map(line).join("\n"));
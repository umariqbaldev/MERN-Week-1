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

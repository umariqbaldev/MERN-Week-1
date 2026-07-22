# MERN-Week-1

# Assignment 2 — user-insights-cli

A Node command-line script that pulls data from a public API
([jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com)) and
reports on it, written in modern JavaScript.

Problems solved: **P1** (warm-up), **P4–P6** (core), **P7–P8** (challenge).

## How it works

- **Concurrent fetching (P1):** `/users`, `/posts`, and `/todos` are fetched
  with a single `Promise.all` + `async/await` — all three requests run at the
  same time instead of one after another. Non-2xx responses are treated as
  errors via `res.ok`.
- **Per-user report + sort (P4):** posts are counted per `userId` in one
  `reduce` pass, joined with users into
  `{ name, email, city, postCount }`, then sorted by `postCount` descending
  with a `name` ascending tie-break — on a copy, never mutating the input.
- **Summary stats (P5):** total users, total posts, and the average
  posts/user (2 decimals via `toFixed(2)`) computed in a single `reduce`.
- **Todo consistency (P6):** for every user,
  `completedTodos + openTodos === totalTodos` (20 each) — verified with
  `filter` + `every`.
- **Error handling (P7):** all network calls are wrapped in `try/catch`; on
  failure a friendly message is printed to **stderr** and the script exits
  with **code 1**, so stdout stays clean and CI can detect the failure.
- **Aligned table (P8):** the report is printed as a table with no library —
  column width is the widest cell (`Math.max` over lengths), text columns are
  left-aligned with `padEnd`, the numeric column right-aligned with `padStart`.

All transformation uses array methods only (`map` / `filter` / `reduce` /
`sort` / `every`) — no imperative loops.

## Run

```bash
node assignment2-solutions.mjs
```

Test the failure path (broken URL → stderr message, exit code 1):

```bash
node assignment2-solutions.mjs https://broken.invalid
echo $LASTEXITCODE   # PowerShell — prints 1   (bash: echo $?)
```

## Sample output

```
P1 users: 10
P1 posts: 100
P1 todos: 200
P4 sorted (postCount desc, name asc): [
  'Chelsey Dietrich',
  'Clementina DuBuque',
  'Clementine Bauch',
  'Ervin Howell',
  'Glenna Reichert',
  'Kurtis Weissnat',
  'Leanne Graham',
  'Mrs. Dennis Schulist',
  'Nicholas Runolfsdottir V',
  'Patricia Lebsack'
]
P5 stats: { users: 10, posts: 100, avgPostsPerUser: '10.00' }
P6 every user: completed + open === total: true
P6 every user has 20 todos: true
P7 fetch ok: 10 users (exit code stays 0)

P8 report table:
NAME                      CITY            POSTS
Chelsey Dietrich          Roscoeview         10
Clementina DuBuque        Lebsackbury        10
Clementine Bauch          McKenziehaven      10
Ervin Howell              Wisokyburgh        10
Glenna Reichert           Bartholomebury     10
Kurtis Weissnat           Howemouth          10
Leanne Graham             Gwenborough        10
Mrs. Dennis Schulist      South Christy      10
Nicholas Runolfsdottir V  Aliyaview          10
Patricia Lebsack          South Elvis        10
```

Every user has exactly 10 posts, so the sort tie-break dominates and the
names come out alphabetical — which is itself proof the comparator works.

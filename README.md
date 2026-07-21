# js-idioms

Assignment 1 — a small library of **pure functions** written in idiomatic, immutable JavaScript.

- ES Modules (`"type": "module"`)
- **No imperative loops** — no `for` / `while` / `forEach`; all logic uses array methods
- **Every function is pure** — inputs are never mutated; new values are returned
- Run the demo + purity checks: `npm start`

## Function signatures

### `sum(nums: number[]): number`

Sum of an array via `reduce` with a `0` seed (so `sum([]) === 0`).

```js
sum([1, 2, 3, 4]); // 10
```

### `sumBy(items: T[], fn: (item: T) => number): number`

Sum of a derived value per item. Uses `reduce`.

```js
sumBy([{ n: 2 }, { n: 3 }], x => x.n); // 5
```

### `groupBy(items: T[], keyFn: (item: T) => string): Record<string, T[]>`

Groups items into `key → array` in one `reduce` pass.

```js
groupBy(['a', 'bb', 'cc'], s => String(s.length));
// { '1': ['a'], '2': ['bb', 'cc'] }
```

### `groupCount(items: T[], keyFn: (item: T) => string): Record<string, number>`

Counts items per key — same single-pass `reduce`, storing counts instead of arrays.

```js
groupCount(students, s => s.city); // { Lahore: 2, Karachi: 1 }
```

### `uniqueBy(items: T[], keyFn: (item: T) => K): T[]`

Keeps the **first** item per key. A `Set` tracks seen keys (no nested loops).
`uniqueByLast` is the "keep **last** occurrence" variant, built on a `Map`.

```js
uniqueBy([{ id: 1, v: 'a' }, { id: 1, v: 'b' }, { id: 2 }], x => x.id);
// [{ id: 1, v: 'a' }, { id: 2 }]  — length 2, first wins
```

### `sortByThenBy(items: T[], k1, k2): T[]`

**Pure** two-key sort — sorts a copy (`[...items].sort`), never reorders the input.
Each key may be a property name (`'marks'`) or a key function (`s => s.marks`;
negate a numeric key for descending). Falls through to the second key on ties
via `||`. Stable (ES2019 guarantee): items equal on both keys keep input order.

```js
sortByThenBy(students, s => -s.marks, s => s.name); // marks desc, name asc
```

### `chunk(arr: T[], size: number): T[][]`

Splits into rows of `size`; the last row may be short. `size <= 0` (or a
non-integer) **throws a `RangeError`** — failing fast beats a silent wrong
answer or an infinite loop.

```js
chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
chunk([], 3);              // []
```

### `pipe(...fns): (x) => result`

Left-to-right function composition: `pipe(f, g)(x) === g(f(x))`.
`compose` is the right-to-left twin (one change: `reduceRight`).

```js
pipe(x => x + 1, x => x * 2)(3); // 8
compose(x => x + 1, x => x * 2)(3); // 7
```

## Purity test (P9)

`npm start` ends with a purity check: the input array **and** its objects are
`Object.freeze`-d, the functions are called inside `try/catch`, and the script
asserts they **neither throw nor change the input** (verified against a JSON
snapshot). ES modules run in strict mode, so any hidden mutation of frozen data
would throw instead of failing silently.

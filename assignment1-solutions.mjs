// Shared test data
const students = [
  { name: "Ali", city: "Lahore", marks: 80 },
  { name: "Sara", city: "Karachi", marks: 90 },
  { name: "Ahmed", city: "Lahore", marks: 80 },
];

// ---------- P1. sum / sumBy (warm-up) ----------
export const sum = (nums) => nums.reduce((acc, n) => acc + n, 0);

// DEEPER: generalize to sumBy(items, fn)
export const sumBy = (items, fn) =>
  items.reduce((acc, item) => acc + fn(item), 0);

console.log("P1 sum:", sum([1, 2, 3, 4]));            // 10
console.log("P1 sum empty:", sum([]));                // 0 (the seed)
console.log("P1 sumBy:", sumBy(students, s => s.marks)); // 250


// ---------- P4. groupBy / groupCount (core) ----------
export const groupBy = (items, keyFn) =>
  items.reduce((acc, item) => {
    const key = keyFn(item);
    (acc[key] ??= []).push(item);
    return acc;
  }, {});

// DEEPER: groupCount — counts in the same single-pass style, no second pass
export const groupCount = (items, keyFn) =>
  items.reduce((acc, item) => {
    const key = keyFn(item);
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

console.log("P4 groupBy:", groupBy(['a', 'bb', 'cc'], s => String(s.length)));
// { '1': ['a'], '2': ['bb','cc'] }
console.log("P4 groupCount:", groupCount(students, s => s.city));
// { Lahore: 2, Karachi: 1 }

// ---------- P5. uniqueBy (core) ----------

export const uniqueBy = (items, keyFn) => {
  const seen = new Set();
  return items.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

// DEEPER: keep the LAST occurrence — Map overwrites, last write wins.
export const uniqueByLast = (items, keyFn) => [
  ...items.reduce((map, item) => map.set(keyFn(item), item), new Map()).values(),
];

console.log("P5 uniqueBy:", uniqueBy(students, s => s.city).map(s => s.name));
// ['Ali','Sara'] — first Lahore wins
console.log("P5 uniqueByLast:", uniqueByLast(students, s => s.city).map(s => s.name));
// ['Ahmed','Sara'] — last Lahore wins

// ---------- P6. sortByThenBy (core) ----------
// PURE two-key sort: sorts a copy, never reorders the input.

const cmp = (a, b) => (typeof a === 'string' ? a.localeCompare(b) : a - b);
const toKeyFn = (k) => (typeof k === 'function' ? k : (x) => x[k]);

export const sortByThenBy = (items, k1, k2) => {
  const f1 = toKeyFn(k1);
  const f2 = toKeyFn(k2);
  return [...items].sort((a, b) => cmp(f1(a), f1(b)) || cmp(f2(a), f2(b)));
};


console.log("P6 asc:", sortByThenBy(students, s => s.marks, s => s.name).map(s => s.name));
// ['Ahmed','Ali','Sara'] 
console.log("P6 desc:", sortByThenBy(students, s => -s.marks, s => s.name).map(s => s.name));
// ['Sara','Ahmed','Ali']
console.log("P6 input untouched:", students[0].name); // Ali

// ---------- P7. chunk (core) ----------

export const chunk = (arr, size) => {
  if (!Number.isInteger(size) || size <= 0) {
    throw new RangeError(`chunk: size must be a positive integer, got ${size}`);
  }
  return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size),
  );
};

console.log("P7 chunk:", chunk([1, 2, 3, 4, 5], 2)); // [[1,2],[3,4],[5]]
console.log("P7 chunk:", chunk([1, 2, 3], 5));       // [[1,2,3]]
console.log("P7 chunk empty:", chunk([], 3));        // []

// ---------- P8. pipe / compose (challenge) ----------
export const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);

export const compose = (...fns) => (x) => fns.reduceRight((v, f) => f(v), x);

console.log("P8 pipe:", pipe(x => x + 1, x => x * 2)(3));     // 8 = (3+1)*2
console.log("P8 compose:", compose(x => x + 1, x => x * 2)(3)); // 7 = (3*2)+1

// ---------- P9. purity test (challenge) ----------

const before = JSON.stringify(students);   
Object.freeze(students);                   // freeze the array itself...
students.map(Object.freeze);               // ...and every object inside
try {
  sortByThenBy(students, s => s.marks, s => s.name);
  uniqueBy(students, s => s.city);
  chunk(students, 2);

  console.assert(JSON.stringify(students) === before, "FAIL: input was changed!");
  console.log("P9 purity check passed: no throw + input unchanged");
} catch (e) {
  console.error("P9 purity check FAILED — a function threw:", e.message);
}

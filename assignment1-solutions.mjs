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

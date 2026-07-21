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

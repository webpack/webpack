import type { Named } from "./files/names.ts";
const area = (a: number, b: number): number => a * b;
const named: Named = { name: "a", age: 1 };
module.exports = { area, named };

import type {
	i32,
	f64,
	Borrowed,
	Mutable,
	Cell
} from "../../../../tooling/ironclad/ironclad";

interface Node {
	next?: Node;
	value: i32;
}
interface Table {
	[name: string]: i32;
}
type Reader = (at: i32) => i32;
type Kind = "small" | "large";
type Pair = [first: i32, second: string];

class Tally {
	seen: Cell<i32> = 0;
	note: string | null = null;
}
function pick(count: i32, wide: true): i32;
function pick(count: i32): string;
function pick(count: i32, wide = false): i32 | string {
	return wide ? count + 1 : `${count}`;
}
const first = <T extends i32 = i32>(values: Borrowed<T[]>): i32 => values[0];
const sizeOf = (text?: string): i32 => text!.length;
const labelOf = (kind: Kind): i32 => (kind === "small" ? 1 : 2);
const kinds = { one: 1, two: 2 } as const;
const applied = (read: Reader, at: i32): i32 => read(at);
const joined = (...parts: string[]): i32 => parts.length;
const pairOf = ([count, text]: Pair): i32 => count + text.length;
function isLarge(value: string): value is "large" {
	return value === "large";
}
export const main = (): f64 => {
	const table: Mutable<Table> = {};
	table["a"] = 4;
	const items: Mutable<i32[]> = [3, 4];
	items.push(5);
	const known = table["a"] as i32;
	let total: f64 = 0;
	for (let i: i32 = 0; i < items.length; i++) total += items[i]!;
	return (
		total +
		known +
		pick(1, true) +
		pick(12).length +
		first(items) +
		sizeOf("abc") +
		labelOf("large") +
		kinds.two +
		applied((at: i32): i32 => at * 2, 5) +
		joined("a", "b") +
		(isLarge("large") ? 1 : 0)
	);
};

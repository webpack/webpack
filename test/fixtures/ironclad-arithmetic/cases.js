/** @import { i32, i64, u64, f32 } from "../../../tooling/ironclad/ironclad" */
/**
 * @param {i32} n a count
 * @param {i64} big a large count
 * @param {boolean} flag a flag
 * @param {string} label a label
 * @returns {i32} a sum
 */
function sum(n, big, flag, label) {
	let total = 0;
	for (let i = 0; i < n; i++) total += 1 + i;
	let j;
	for (j = 0; j < n; j++) {}
	for (;;) break;
	/** @type {f32} */
	const single = Math.fround(1.5);
	/** @type {i64} */
	const a = BigInt.asIntN(64, big * big);
	/** @type {u64} */
	const b = BigInt.asUintN(64, big);
	/** @type {i64} */
	const c = BigInt(n) & big;
	/** @type {number} */
	const r = Math.sqrt(n) + Number(big) + 2 ** n + +n;
	/** @type {i32} */
	const d = (n, 2.5);
	/** @type {i32} */
	const e = ~n ^ (n << 1);
	const f = -n + -1 + (1 + 2) + (1 + 2.5);
	if (!flag || (n > 0 && flag)) total = n;
	outer: while (flag) break outer;
	do {
		total--;
	} while (total > 0);
	if (label) throw new Error(label);
	return sum(n, big, flag, label, 4) + Math.max(n) + unknown(n) + label.length;
	void (typeof n + notDeclared + label.trim() + label[0]());
}
/**
 * @param {f32} x a float
 * @returns {f32} its remainder
 */
const half = (x) => x % 2;
const one = 1,
	two = 2;

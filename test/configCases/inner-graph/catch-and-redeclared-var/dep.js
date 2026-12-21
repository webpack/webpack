export const importedVal = 42;
export const forVal = "loop";
export const arrowVal = 99;
export function pureMaker(x) {
	return { x };
}
export class Base {
	hello() {
		return "hi";
	}
}
export const dupVal = "kept";
export const log = [];
export function recordOuter() {
	log.push("outer");
	return 1;
}
export function recordDup(v) {
	log.push(`dup:${v}`);
	return 2;
}
export function importedImpure() {
	log.push("impure");
	return 3;
}
export function importedImpureAndPure() {
	log.push("deferred-and");
	return 4;
}
export function importedImpureAfterTrue() {
	log.push("true-then-deferred");
	return 5;
}
/*#__NO_SIDE_EFFECTS__*/
export function noSideEffectsImport() {
	return 6;
}
export const unusedExport = { a: 1 };
export const pureUnused1 = { b: 2 };
export const pureUnused2 = { c: 3 };
export const pureUnused3 = { d: 4 };
export const unusedFlags = {
	unusedExport: __webpack_exports_info__.unusedExport.used,
	pureUnused1: __webpack_exports_info__.pureUnused1.used,
	pureUnused2: __webpack_exports_info__.pureUnused2.used,
	pureUnused3: __webpack_exports_info__.pureUnused3.used
};

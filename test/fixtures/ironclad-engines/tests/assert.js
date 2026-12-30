export function assert(actual, expected) {
	if (actual !== expected) throw new Error(`got ${actual}, not ${expected}`);
}

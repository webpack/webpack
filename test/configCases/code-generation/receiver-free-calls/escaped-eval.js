// A direct call spelled with an escape is still direct, so the export keeps the wrapper.
// WHY: V8 before 14 crashes where a method, as webpack writes a module, holds one itself.
// Naming the function called here in plain letters would end what this file tests.
function callsEscaped() {
	\u0065val("");
}

export function escapedEvaluated(value) {
	return value + 8;
}

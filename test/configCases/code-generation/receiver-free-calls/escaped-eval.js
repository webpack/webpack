// A direct call spelled with an escape is still direct, so the export keeps the wrapper.
\u0065val("");

export function escapedEvaluated(value) {
	return value + 8;
}

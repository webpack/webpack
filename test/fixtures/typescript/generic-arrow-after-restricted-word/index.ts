function returned() {
	return <T>
		(value: T) => value;
}
function returnedAcrossParameters() {
	return <
		T
	>(value: T): T => value;
}
function thrown() {
	throw <T,>
		(value: T) => value;
}
function* yielded() {
	yield <T>(value: T) => value;
	yield <T,>(value: T) => value;
	yield <T>
		(value: T) => value;
	const a = yield <T>(value: T): T => value;
	yield* <T>(value: T) => [value];
}
const called = f(<T>
	(value: T) => value);
const property = { return: <T>
	(value: T) => value };

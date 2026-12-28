function returned() {
	return <
		T extends unknown
	>(value: T): T => value;
}
function thrown() {
	throw <
		T,
		U,
	>(first: T, second: U) => first;
}
function* yielded() {
	yield <
		T
	>(value: T)
		: T => value;
}
function commented() {
	return <T, // the value
	>(value: T) => value;
}
function broken() {
	return <T,>
	(value: T) => value;
}
function flat() {
	return <T,>(value: T) => value;
}

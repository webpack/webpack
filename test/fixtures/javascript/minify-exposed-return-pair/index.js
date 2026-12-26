export function f(condition) {
	{
		if (condition) return value();
		function value() { return 1; }
	}
	return tail();
}
export function methods(condition, object) {
	{
		if (condition) return value();
		function value() { return object.method(); }
	}
	return object.tail();
}
export function lexical(condition) {
	{
		let value = mark();
		if (condition) return value;
	}
	return tail();
}
export function finalized(condition) {
	try {
		if (condition) return 1;
	} finally {
		mark();
	}
	return tail();
}

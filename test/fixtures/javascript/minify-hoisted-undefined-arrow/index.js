export function f() {
	use(() => x);
	{
		let a = g();
		use(a);
		return a;
		var x = h();
	}
	tail();
}
export function longName() {
	use(() => longUndefinedValue);
	{
		let a = g();
		use(a);
		return a;
		var longUndefinedValue = h();
	}
}

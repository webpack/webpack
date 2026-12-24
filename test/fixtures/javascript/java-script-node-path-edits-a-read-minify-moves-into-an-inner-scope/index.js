export function f() {
	let outer = read();
	sink(outer, outer);
	{
		let inner = read();
		sink(inner, inner);
		mark(inner);
	}
	last(outer);
}

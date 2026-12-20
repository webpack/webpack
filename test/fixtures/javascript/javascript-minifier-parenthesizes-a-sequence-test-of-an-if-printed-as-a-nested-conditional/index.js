// A comments callback leaves each `if` to print as the `?:` its `return` takes,
// so the second test, folded to `o,...`, prints as the first one's alternate.
export function a(count) {
	const o = {};
	const f = (n) => {
		if (n === "gray") return false;
		if (!o || Object.keys(o).length === 0) return true;
		return n in o;
	};
	return [
		f("x"),
		f("gray"),
		count((n) => {
			if (n) return 1;
			if (!o || Object.keys(o).length) return 2;
			return 3;
		})
	];
}

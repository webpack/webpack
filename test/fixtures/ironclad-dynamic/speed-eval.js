// What a direct `eval` sees and changes, against what the compiler knows.

const thrown = (run) => {
	try {
		return ["returned", run()];
	} catch (error) {
		return error.name;
	}
};

exports.assigned = () => {
	let count = 1;
	const step = 2;
	const add = (a) => a + step;
	function twice(a) {
		return a * 2;
	}
	const before = [add(1), twice(2), count];
	eval("count = 'text'; twice = (a) => `${a}!`;");
	return [before, add(1), twice(2), count, eval("add('x')"), eval("add")(5), eval("[count, step].length")];
};

exports.early = () => [
	thrown(() => {
		eval("read()");
		const late = 1;
		function read() {
			return late;
		}
		return late;
	}),
	thrown(() => {
		const read = () => late;
		eval("read()");
		const late = 2;
		return read();
	})
];

exports.inside = () => {
	const made = eval("(() => { class P { constructor(x) { this.x = x; } twice() { return this.x * 2; } } class Q extends P {} const { a, ...rest } = { a: 1, b: 2, c: 3 }; let [m, n] = [1, 2]; [m, n] = [n, m]; let s = 0; for (let i = 0; i < 10; i++) s += i % 3; return [new Q(4).twice(), a, rest, m, n, s, { x: 1, y: { z: [2] } }]; })()");
	return made;
};

exports.functions = () => {
	const make = new Function("a", "b", "const o = { a, b }; return [o.a + o.b, 'text'.charCodeAt(1), [3, 4].push(5), Math.max(a, b)];");
	const strings = [];
	for (let i = 0; i < 20; i++) strings.push(make(i, 1)[0]);
	return [make(1, 2), strings];
};

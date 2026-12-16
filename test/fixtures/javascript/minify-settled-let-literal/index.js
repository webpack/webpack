function wrapper() {
	let foo;
	const bar = (() => { foo = {} })();
	foo.bar = bar;
	return foo;
}
console.log(wrapper());
function initializedRead() {
	function read() { return foo; }
	let foo;
	const bar = (() => { foo = read() })();
	return [foo, bar];
}
console.log(initializedRead());
function throwing() {
	function read() { return foo; }
	let foo;
	try {
		const bar = (() => { foo = missingValue })();
		return [foo, bar];
	} catch (error) { return [read(), error.name]; }
}
console.log(throwing());
function prefixed() {
	let foo;
	const bar = (() => { console.log("before"); foo = {} })();
	return [foo, bar];
}
console.log(prefixed());
function readResult() {
	let foo;
	const bar = (() => { foo = {}; return 3 })();
	return [foo, bar];
}
console.log(readResult());

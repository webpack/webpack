var tests = 0;
Object.defineProperties(globalThis, {
	foo: {
		get() {
			console.log("foo", tests);
			return tests++ === firstTrue;
		}
	},
	bar: {
		get() {
			console.log("bar", i);
			return i !== 2;
		}
	}
});
function baz() {
	console.log("baz", i);
}
function stuff() {
	console.log("stuff");
}

function unread(source) {
	let { a } = Object, b = "b";
	const { c: d, e = console.log("default"), f } = source;
	return b;
}
function kept(source) {
	const { g, ...rest } = source;
	const { [console.log("key")]: h, i } = source;
	const { j: { k } } = source;
	return rest;
}
function nullish() {
	try {
		const { l } = null;
		console.log("no error");
	} catch (error) {
		console.log(error.name);
	}
}
console.log(unread({}), kept({ g: 1, m: 2, j: {} }));
nullish();
function readsCaller() {
	const { caller } = Function;
}
function poisoned() {
	try {
		readsCaller();
		console.log("no error");
	} catch (error) {
		console.log(error.name);
	}
}
poisoned();

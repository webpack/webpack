const log = [];
const make = (name, value) => ({
	valueOf() {
		log.push(name);
		return value;
	}
});
function unread(a, b) {
	a == 1;
	a < b;
	a - b;
	class Keyed {
		[a]() {}
		static [b] = 1;
	}
	return log.length;
}
function read(a) {
	const before = log.length;
	const equal = a == 1;
	return [equal, before, log.length].join();
}
function throws(run) {
	try {
		run();
	} catch (error) {
		return error.name;
	}
}
const undefinedOnes = (a, b) => [typeof a === "undefined", typeof b.c !== "undefined", typeof missing === "undefined"];
console.log(unread(1, 2), read(make("read", 1)), undefinedOnes(void 0, {}).join());
console.log(throws(() => { class Prototype { static ["prototype"]() {} } }));
console.log(throws(() => { class Template { static [`prototype`]() {} } }));

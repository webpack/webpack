function first(input) {
	if (!input.y) return undefined;
	return input;
}
function written(flag, value) {
	return flag ? value : void 0;
}
function access(object, key) {
	return object == null ? void 0 : object[key];
}
var enabled = true;
function choose() {
	console.log("choose");
	return enabled;
}
function fallback(value) {
	console.log("fallback");
	return value + 1;
}
function example(value) {
	if (value === undefined) return undefined;
	if (choose()) return value;
	return fallback(value);
}
function note(value) {
	console.log(value);
	return 3;
}
function effectful(flag) {
	return flag ? 7 : void note("void");
}
function sequence(flag) {
	return flag ? (note("sequence"), 9) : void 0;
}
function heritage(flag) {
	return flag ? 8 : void (class extends [void 0][0] {});
}
function relation(flag, left, right) {
	return flag ? 8 : void (left < right);
}
function staticKey(flag, key) {
	return flag ? 8 : void class { static [key]() {} };
}
function instanceKey(flag, key) {
	return flag ? 8 : void class { [key]() {} };
}
function nested(flag, value) {
	try {
		return flag ? value : void 0;
	} finally {
		console.log("finally");
	}
}
async function asynchronous(flag, value) {
	return flag ? value : void 0;
}
function* generator(flag, value) {
	return flag ? value : void 0;
}
async function* asyncGenerator(flag, value) {
	return flag ? value : void 0;
}
console.log(first({ y: 0 }), first({ get y() { console.log("get"); return 1; } }).y);
console.log(written(false, 7), written(true, 7));
console.log(access(null, "key"), access({ key: 4 }, "key"));
console.log(example(void 0), example(4));
enabled = false;
console.log(example(4));
console.log(effectful(false), effectful(true), sequence(false), sequence(true));
try {
	heritage(false);
} catch (error) {
	console.log(error.name);
}
const key = { toString() { console.log("key"); return "method"; } };
console.log(staticKey(false, key), instanceKey(false, key));
const left = { valueOf() { console.log("left"); return 1; } };
const right = { valueOf() { console.log("right"); return 2; } };
console.log(relation(false, left, right), nested(false, 5));
console.log(asynchronous.name, generator(false, 5).next().value, asyncGenerator.name);

function assign(target, key, value) {
	target[key] = value;
}
globalThis.holder = {};
assign(globalThis.holder, "first", function () { return value; });
assign(globalThis.holder, "second", function () { return value + 1; });
const value = 42;
console.log(globalThis.holder.first(), globalThis.holder.second());

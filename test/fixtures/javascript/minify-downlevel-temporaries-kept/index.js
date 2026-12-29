const calls = [];
const log = (value) => { calls.push(value); return value; };
const receivers = () => [undefined, null, { call: (x) => log(x), value: 0, next: { call: (x) => log("next" + x), value: 1 } }, { call: () => null, value: "v", next: null }];
const each = (name, run) => receivers().forEach((native, i) => {
	calls.length = 0;
	const world = { native, get: () => native, added: true, "key-1": native };
	const result = run(world, "body", "key-1");
	console.log(name, i, JSON.stringify(result), typeof result, calls.join());
});

// Here something else reads or writes the temporary, or may see it.
each("read later", function (world, body) {
	var _a;
	if (!world.added) return false;
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body);
	return _a === world.native;
});
each("read in the call", function (world) {
	var _a;
	if ((_a = world.native) === null || _a === void 0 ? void 0 : _a.call(_a.value)) return 1;
	return 2;
});
each("captured", function (world, body) {
	var _a;
	const read = () => _a;
	if ((_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body)) return 1;
	return read() === world.native;
});
each("written in the call", function (world) {
	var _a;
	if (!world.added) return false;
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.call(_a = "written");
	return _a === "written";
});
each("shared", function (world, body) {
	var _a;
	if ((_a = world.native) === null || _a === void 0 ? void 0 : _a.value) return 1;
	if ((_a = world.get()) === null || _a === void 0 ? void 0 : _a.call(body)) return 2;
	return 3;
});
each("parameter", function (world, _a) {
	if (!world.added) return false;
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.call("parameter");
	return arguments.length;
});
each("another name", function (world, body) {
	var _a, _b = { call: () => log("other"), value: "other" };
	if ((_a = world.native) === null || _a === void 0 ? void 0 : _b.value) return 1;
	(_a = world.native) === null || _b === void 0 ? void 0 : _b.call(body);
	return 2;
});
each("one comparison", function (world, body) {
	var _a, _b;
	const holder = { native: world.native || undefined };
	if ((_a = world.native) === null ? void 0 : body) return 1;
	if ((_b = holder.native) === void 0 ? void 0 : _b.value) return 2;
	return 3;
});
each("other result", function (world, body) {
	var _a, _b;
	if ((_a = world.native) === null || _a === void 0 ? null : _a.value) return 1;
	return (_b = world.native) === null || _b === void 0 ? null : _b.call(body);
});
var _top;
(_top = receivers()[2]) === null || _top === void 0 ? void 0 : _top.call("top");
if ((_top = receivers()[0]) === null || _top === void 0 ? void 0 : _top.value) log("top");
console.log(calls.join(), typeof _top);

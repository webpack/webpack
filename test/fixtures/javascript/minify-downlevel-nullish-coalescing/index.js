const calls = [];
const log = (value) => { calls.push(value); return value; };
const receivers = () => [undefined, null, { call: (x) => log(x), value: 0, next: { call: (x) => log("next" + x), value: 1 } }, { call: () => null, value: "v", next: null }];
const each = (name, run) => receivers().forEach((native, i) => {
	calls.length = 0;
	const world = { native, get: () => native, added: true, "key-1": native };
	const result = run(world, "body", "key-1");
	console.log(name, i, JSON.stringify(result), typeof result, calls.join());
});

each("tested for false", function (world) {
	var _a, _b;
	if ((_a = world.native) !== null && _a !== void 0 ? _a : false) return 1;
	if (!((_b = world.get()) !== null && _b !== void 0 ? _b : true)) return 2;
	return 3;
});
each("tested for true", function (world) {
	var _a, _b;
	if ((_a = world.native) !== null && _a !== void 0 ? _a : true) log("then");
	if (!((_b = world.native) != null ? _b : false)) log("not");
	return 3;
});
each("swapped", function (world) {
	var _a, _b;
	if ((_a = world.native) === null || _a === void 0 ? false : _a) return 1;
	if ((_b = world.native) == null ? 0 : _b) return 2;
	return 3;
});
each("literal first", function (world) {
	var _a, _b;
	if (null !== (_a = world.native) && void 0 !== _a ? _a : false) log("then"); else log("else");
	if (null == (_b = world.native) ? 1 : _b) return 1;
	return 2;
});
each("falsy value", function (world) {
	var _a, _b, _c;
	const holder = { value: world.native ? world.native.value : null };
	if ((_a = holder.value) !== null && _a !== void 0 ? _a : true) log("then");
	if (!((_b = holder.value) !== null && _b !== void 0 ? _b : false)) log("not");
	return (_c = holder.value) !== null && _c !== void 0 ? _c : "default";
});
each("unread", function (world) {
	var _a, _b;
	if (!world.added) return false;
	(_a = world.native) !== null && _a !== void 0 ? _a : log("default");
	(_b = world.get()) === null || _b === void 0 ? log("other") : _b;
	return true;
});
each("operand", function (world) {
	var _a, _b;
	if (((_a = world.native) !== null && _a !== void 0 ? _a : false) && world.added) return 1;
	if (world.missing || ((_b = world.get()) !== null && _b !== void 0 ? _b : log("default"))) return 2;
	return 3;
});
each("default is an operation", function (world, body) {
	var _a, _b;
	return [
		((_a = world.native) !== null && _a !== void 0 ? _a : world.missing || body) === body,
		((_b = world.native) !== null && _b !== void 0 ? _b : world.added && body) === body
	];
});
each("chained defaults", function (world, body) {
	var _a, _b;
	const found = (_b = (_a = world.missing) !== null && _a !== void 0 ? _a : world.native) !== null && _b !== void 0 ? _b : body;
	return typeof found;
});
each("default of a chain", function (world, body) {
	var _a, _b, _c, _d;
	if ((_b = (_a = world.native) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : false) return 1;
	return (_d = (_c = world.get()) === null || _c === void 0 ? void 0 : _c.call(body)) !== null && _d !== void 0 ? _d : "default";
});
each("nullish assignment", function (world, body) {
	var _a, _b;
	if (!world.added) return false;
	(_a = world.missing) !== null && _a !== void 0 ? _a : (world.missing = body);
	if ((_b = world.native) !== null && _b !== void 0 ? _b : (world.native = false)) return 1;
	return [world.missing, world.native];
});
each("logical defaults", function (world) {
	var _a;
	while ((_a = world.native) !== null && _a !== void 0 ? _a : false) { log("while"); world.native = null; }
	do { log("do"); } while ((_a = world.native) !== null && _a !== void 0 ? _a : false);
	return 1;
});
each("written in a closure", function (world, body) {
	var _a, _b;
	const tested = () => { if ((_a = world.native) !== null && _a !== void 0 ? _a : false) return 1; return 2; };
	const returned = () => { log("returned"); return typeof ((_b = world.get()) === null || _b === void 0 ? body : _b); };
	return [tested(), returned(), tested(), returned()];
});

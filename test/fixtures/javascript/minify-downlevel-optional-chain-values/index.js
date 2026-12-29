const calls = [];
const log = (value) => { calls.push(value); return value; };
const receivers = () => [undefined, null, { call: (x) => log(x), value: 0, next: { call: (x) => log("next" + x), value: 1 } }, { call: () => null, value: "v", next: null }];
const each = (name, run) => receivers().forEach((native, i) => {
	calls.length = 0;
	const world = { native, get: () => native, added: true, "key-1": native };
	const result = run(world, "body", "key-1");
	console.log(name, i, JSON.stringify(result), typeof result, calls.join());
});

each("results", function (world, body, key) {
	var _a, _b, _c, _d, _e;
	return [
		(_a = world.native) === null || _a === void 0 ? void 0 : _a.value,
		(_b = world[key]) === null || _b === void 0 ? void 0 : _b.call(body),
		!((_c = world.get()) === null || _c === void 0 ? void 0 : _c.value),
		`${(_d = world.native) === null || _d === void 0 ? void 0 : _d.value}`,
		typeof ((_e = world.native) === null || _e === void 0 ? void 0 : _e.value)
	];
});
each("comparisons", function (world) {
	var _a, _b, _c, _d;
	return [
		((_a = world.native) === null || _a === void 0 ? void 0 : _a.value) === 0,
		((_b = world.native) === null || _b === void 0 ? void 0 : _b.value) === void 0,
		((_c = world.native) === null || _c === void 0 ? void 0 : _c.value) != null,
		((_d = world.native) === null || _d === void 0 ? void 0 : _d.value) > 0
	];
});
each("returned past a guard", function (world, body) {
	var _a, _b;
	if (world.missing) return (_a = world.native) === null || _a === void 0 ? void 0 : _a.value;
	return (_b = world.native) === null || _b === void 0 ? void 0 : _b.call(body);
});
each("picked", function (world, body) {
	var _a, _b;
	return world.added ? (_a = world.native) === null || _a === void 0 ? void 0 : _a.value : (_b = world.get()) === null || _b === void 0 ? void 0 : _b.call(body);
});
each("assigned", function (world, body) {
	var _a, _b;
	var first = (_a = world.native) === null || _a === void 0 ? void 0 : _a.value;
	world.kept = (_b = world.get()) === null || _b === void 0 ? void 0 : _b.next;
	return [first, first, world.kept && world.kept.value];
});
each("argument", function (world) {
	var _a;
	return log((_a = world.native) === null || _a === void 0 ? void 0 : _a.value);
});
each("operands", function (world, body) {
	var _a, _b;
	return [
		((_a = world.native) === null || _a === void 0 ? void 0 : _a.value) && log("and"),
		((_b = world.native) === null || _b === void 0 ? void 0 : _b.value) || log("or")
	];
});
each("nested chains", function (world, body) {
	var _a, _b, _c, _d;
	if (!world.added) return false;
	(_b = (_a = world.native) === null || _a === void 0 ? void 0 : _a.next) === null || _b === void 0 ? void 0 : _b.call(body);
	if ((_d = (_c = world.get()) === null || _c === void 0 ? void 0 : _c.next) === null || _d === void 0 ? void 0 : _d.value) return 1;
	return 2;
});
each("chain in an argument", function (world, body) {
	var _a, _b;
	if (!world.added) return false;
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.call((_b = world.get()) === null || _b === void 0 ? void 0 : _b.value);
	return true;
});
each("optional method", function (world, body) {
	var _a, _b, _c, _d;
	if (!world.added) return false;
	(_b = (_a = world.native || { value: 1 }).call) === null || _b === void 0 ? void 0 : _b.call(_a, body);
	if ((_d = (_c = world.native || { value: 1 }).call) === null || _d === void 0 ? void 0 : _d.call(_c, body)) return 1;
	return 2;
});
each("receiver of a bare call", function (world) {
	var _a;
	const holder = { read: function () { return this === holder; } };
	if ((_a = holder.read) === null || _a === void 0 ? void 0 : _a()) return "kept";
	return "gone";
});
each("deleted", function (world) {
	var _a;
	if (!world.added) return false;
	(_a = world.native) === null || _a === void 0 ? true : delete _a.value;
	return JSON.stringify(world.native);
});
each("reads a getter once", function (world) {
	var _a, reads = 0;
	const holder = { get native() { reads++; return world.native; } };
	if ((_a = holder.native) === null || _a === void 0 ? void 0 : _a.value) return ["set", reads];
	return ["unset", reads];
});
each("thrown", function (world) {
	var _a, _b;
	try {
		if (!world.added) return 0;
		(_a = world.native) === null || _a === void 0 ? void 0 : _a.missing();
		throw (_b = world.native) === null || _b === void 0 ? void 0 : _b.value;
	} catch (error) {
		return error instanceof TypeError ? "type error" : error;
	}
});
each("generator", function (world, body) {
	return [...(function* () {
		var _a, _b;
		if (!world.added) return;
		yield (_a = world.native) === null || _a === void 0 ? void 0 : _a.value;
		if ((_b = world.native) === null || _b === void 0 ? void 0 : _b.call(body)) return;
		yield "rest";
	})()];
});
each("arrow", (world, body) => {
	var _a;
	const inner = () => { if ((_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body)) return 1; return 2; };
	return inner();
});

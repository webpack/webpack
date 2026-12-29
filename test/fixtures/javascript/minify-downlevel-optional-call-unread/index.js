const calls = [];
const log = (value) => { calls.push(value); return value; };
const receivers = () => [undefined, null, { call: (x) => log(x), value: 0, next: { call: (x) => log("next" + x), value: 1 } }, { call: () => null, value: "v", next: null }];
const each = (name, run) => receivers().forEach((native, i) => {
	calls.length = 0;
	const world = { native, get: () => native, added: true, "key-1": native };
	const result = run(world, "body", "key-1");
	console.log(name, i, JSON.stringify(result), typeof result, calls.join());
});

// webpack#24674: TypeScript's `world.native?.remove(body)` below an early return.
each("early return", function (world, body) {
	var _a;
	if (!world.added) {
		return false;
	}
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body);
	return true;
});
each("two early returns", function (world, body) {
	var _a;
	if (!world.added) return 1;
	if (world.missing) return 2;
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body);
	return 3;
});
each("several chains", function (world, body, key) {
	var _a, _b, _c;
	if (!world.added) return false;
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body + 1);
	(_b = world[key]) === null || _b === void 0 ? void 0 : _b.call(body + 2);
	(_c = world.get()) === null || _c === void 0 ? void 0 : _c.call(body + 3);
	return true;
});
each("both branches", function (world, body, key) {
	var _a, _b;
	if (world.added) (_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body);
	else (_b = world[key]) === null || _b === void 0 ? void 0 : _b.call(key);
	if (!world.added) { (_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body); } else log("else");
	return body;
});
each("else if", function (world, body) {
	var _a;
	if (world.missing) log("missing");
	else if (world.added) { (_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body); return 1; }
	return 2;
});
each("last statement", function (world, body) {
	var _a;
	if (!world.added) return;
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body);
});
each("sequence", function (world, body) {
	var _a;
	return log("before"), (_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body), log("after");
});
each("guarded operand", function (world, body) {
	var _a, _b;
	world.added && ((_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body));
	world.missing || ((_b = world.get()) === null || _b === void 0 ? void 0 : _b.call(body));
	return 1;
});
each("voided return", function (world, body) {
	var _a;
	if (world.missing) return 1;
	return void ((_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body));
});
each("deep link", function (_, body) {
	const world = { added: true, native: { call: log } };
	var _a;
	if (!world.added) return false;
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body).length;
	return true;
});

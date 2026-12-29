const calls = [];
const log = (value) => { calls.push(value); return value; };
const receivers = () => [undefined, null, { call: (x) => log(x), value: 0, next: { call: (x) => log("next" + x), value: 1 } }, { call: () => null, value: "v", next: null }];
const each = (name, run) => receivers().forEach((native, i) => {
	calls.length = 0;
	const world = { native, get: () => native, added: true, "key-1": native };
	const result = run(world, "body", "key-1");
	console.log(name, i, JSON.stringify(result), typeof result, calls.join());
});

// How each compiler writes `world.native?.call(body)` and `!= null` for it.
each("typescript", function (world, body) {
	var _a, _b;
	if (!world.added) return false;
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body);
	if ((_b = world.native) === null || _b === void 0 ? void 0 : _b.value) return 1;
	return 2;
});
each("babel", function (world, body) {
	var _world$native, _world$get;
	if (!world.added) return false;
	(_world$native = world.native) === null || _world$native === void 0 || _world$native.call(body);
	if ((_world$get = world.get()) !== null && _world$get !== void 0 && _world$get.value) return 1;
	return 2;
});
each("babel loose", function (world, body) {
	var _world$native, _world$get;
	if (!world.added) return false;
	(_world$native = world.native) == null || _world$native.call(body);
	if ((_world$get = world.get()) != null && _world$get.value) return 1;
	return 2;
});
each("esbuild", function (world, body) {
	var _a, _b;
	if (!world.added) return false;
	(_a = world.native) == null ? void 0 : _a.call(body);
	if ((_b = world.native) == null ? void 0 : _b.value) return 1;
	return 2;
});
each("swapped branches", function (world, body) {
	var _a, _b;
	if (!world.added) return false;
	(_a = world.native) !== null && _a !== void 0 ? _a.call(body) : void 0;
	if ((_b = world.native) != null ? _b.value : void 0) return 1;
	return 2;
});
each("literal first", function (world, body) {
	var _a, _b, _c;
	if (!world.added) return false;
	null === (_a = world.native) || void 0 === _a ? void 0 : _a.call(body);
	if (null === (_b = world.native) || void 0 === _b ? void 0 : _b.value) return 1;
	if (null == (_c = world.native) ? void 0 : _c.next) return 2;
	return 3;
});
each("undefined name", function (world, body) {
	var _a, _b;
	if (!world.added) return false;
	(_a = world.native) === null || _a === undefined ? undefined : _a.call(body);
	if ((_b = world.native) === undefined || _b === null ? undefined : _b.value) return 1;
	return 2;
});
each("let", function (world, body) {
	let _a;
	if (!world.added) return false;
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body);
	return true;
});
each("declared with its value", function (world, body) {
	var _a = world.native, _b = world.get();
	if (_a === null || _a === void 0 ? void 0 : _a.value) return 1;
	_b !== null && _b !== void 0 ? _b.call(body) : void 0;
	return 2;
});
each("assigned in a sequence", function (world, body) {
	var _a;
	if (!world.added) return false;
	(_a = world.native, _a === null || _a === void 0) ? void 0 : _a.call(body);
	return true;
});

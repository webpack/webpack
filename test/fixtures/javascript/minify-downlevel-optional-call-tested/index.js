const calls = [];
const log = (value) => { calls.push(value); return value; };
const receivers = () => [undefined, null, { call: (x) => log(x), value: 0, next: { call: (x) => log("next" + x), value: 1 } }, { call: () => null, value: "v", next: null }];
const each = (name, run) => receivers().forEach((native, i) => {
	calls.length = 0;
	const world = { native, get: () => native, added: true, "key-1": native };
	const result = run(world, "body", "key-1");
	console.log(name, i, JSON.stringify(result), typeof result, calls.join());
});

// webpack#24674: the chain is the test an `if` returns on.
each("return", function (world, body) {
	var _a;
	if ((_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body)) return;
	log("rest");
	return 1;
});
each("return value", function (world, body) {
	var _a;
	if ((_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body)) return "yes";
	return "no";
});
each("negated return", function (world, body) {
	var _a;
	if (!((_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body))) return;
	log("rest");
});
each("statement", function (world, body) {
	var _a, _b;
	if ((_a = world.native) === null || _a === void 0 ? void 0 : _a.value) log("then");
	if (!((_b = world.get()) === null || _b === void 0 ? void 0 : _b.value)) log("not");
	return body;
});
each("else", function (world, body) {
	var _a, _b;
	if ((_a = world.native) === null || _a === void 0 ? void 0 : _a.value) log("then");
	else log("else");
	if ((_b = world.get()) === null || _b === void 0 ? void 0 : _b.call(body)) { log("then"); return 1; } else { log("else"); return 2; }
});
each("operand of a test", function (world, body) {
	var _a, _b, _c;
	if (((_a = world.native) === null || _a === void 0 ? void 0 : _a.call(body)) && world.added) return 1;
	if (world.missing || ((_b = world.get()) === null || _b === void 0 ? void 0 : _b.value)) return 2;
	if (world.added && !((_c = world.native) === null || _c === void 0 ? void 0 : _c.next)) return 3;
	return 4;
});
each("test of a conditional", function (world, body) {
	var _a, _b;
	return [
		((_a = world.native) === null || _a === void 0 ? void 0 : _a.value) ? "a" : "b",
		((_b = world.native) === null || _b === void 0 ? void 0 : _b.value) ? true : false
	];
});
each("loops", function (world, body) {
	var _a, _b, _c, _d, count = 2;
	while ((_a = world.native) === null || _a === void 0 ? void 0 : _a.next) { log("while"); if (count-- < 1) break; }
	do { log("do"); } while (count-- > 0 && ((_b = world.native) === null || _b === void 0 ? void 0 : _b.next));
	for ((_c = world.native) === null || _c === void 0 ? void 0 : _c.call("init"); count++ < 1; (_d = world.native) === null || _d === void 0 ? void 0 : _d.call("update")) log("for");
	for (const item of [1, 2]) {
		if ((_a = world.get()) === null || _a === void 0 ? void 0 : _a.value) continue;
		log(item);
	}
	return count;
});
each("switch", function (world, body) {
	var _a, _b;
	switch ((_a = world.native) === null || _a === void 0 ? void 0 : _a.value) {
		case 0: return "zero";
		case undefined:
			(_b = world.get()) === null || _b === void 0 ? void 0 : _b.call(body);
			return "missing";
		default: return "other";
	}
});
class Application {
	constructor(gl) { this.renderer = { gl }; }
	render() {
		var _a;
		if ((_a = this.renderer.gl) === null || _a === void 0 ? void 0 : _a.call("lost")) return;
		log("render");
	}
	static run(world) {
		var _a;
		if (!world.added) return false;
		(_a = this.native) === null || _a === void 0 ? void 0 : _a.call("static");
		return true;
	}
}
each("method", (world) => { new Application(world.native).render(); });
each("static method", (world) => { Application.native = world.native; return Application.run(world); });

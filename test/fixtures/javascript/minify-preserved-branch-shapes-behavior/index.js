function loops(enabled) {
	var x = 3;
	var values = [];
	if (enabled)
		do
			do values.push(x);
			while (--x);
		while (x);
	else values.push("else");
	return values.join(",");
}
console.log(loops(true), loops(false));
let events = [];
let fail = false;
globalThis.a = true;
globalThis.g = function () {
	events.push("g");
	if (fail) throw "failed";
	return "value";
};
globalThis.i = function () {
	events.push("i");
	return "else";
};
Object.defineProperty(globalThis, "d", { get() { events.push("d"); return 1; } });
function f() {
	if (a) try { return g(); } catch { d; } finally { d; }
	else throw i();
}
console.log(f(), events.join(","));
events = [];
fail = true;
console.log(f(), events.join(","));
events = [];
globalThis.a = false;
try { f(); } catch (error) { console.log(error, events.join(",")); }

const events = [];
events.push(function () { return ["plain", 2]; }().join("|"));
events.push(function () {
	events.push("prefix");
	return ["prefixed"];
}().join());
events.push(function (unused) { return ["argument-result"]; }(
	events.push("argument")
).join());
try {
	events.push(function (unused) { return ["unreached"]; }(missing).join());
} catch (error) {
	events.push(error.name);
}
function* values() {
	events.push("spread");
	yield 0;
}
events.push(function (unused) { return ["spread-result"]; }(...values()).join());
events.push(function () {
	return [{ toString() { events.push("coerce"); return "converted"; } }];
}().join());
try {
	events.push(function () {
		return [{ toString() { throw 42; } }];
	}().join());
} catch (error) {
	events.push(error);
}
console.log(events.join("|"));

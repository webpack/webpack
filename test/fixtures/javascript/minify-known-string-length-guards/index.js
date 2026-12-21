const events = [];
function measured(a, b) {
	var value = ((a = b), a);
	return value.length;
}
events.push(measured(1, "ab"));
events.push(function () {
	events.push("prefix");
	return "abc";
}().length);
events.push(function (unused) { return "abc"; }(events.push("argument")).length);
try {
	events.push(function (unused) { return "abc"; }(missing).length);
} catch (error) {
	events.push(error.name);
}
function* argumentsForLength() {
	events.push("spread");
	yield 1;
}
events.push(function (unused) { return "abc"; }(...argumentsForLength()).length);
events.push(function () {
	return { get length() { events.push("get"); return 7; } };
}().length);
events.push(String({ toString() { events.push("convert"); return "abc"; } }).length);
try {
	events.push(String({ toString() { throw 42; } }).length);
} catch (error) {
	events.push(error);
}
for (const value of ["a", "abcdef", { length: 9 }]) {
	events.push(function (value) { return value.length; }(value));
}
function defaultLength(value = missing) {
	return value.length;
}
try {
	events.push(defaultLength());
} catch (error) {
	events.push(error.name);
}
const box = { text: "abc", length() { return this.text.length; } };
events.push(box.length());
Object.defineProperty(Object.prototype, "length", {
	configurable: true,
	get() { events.push("prototype"); return 99; }
});
events.push(function () { return "abc"; }().length);
delete Object.prototype.length;
console.log(events.join("|"));

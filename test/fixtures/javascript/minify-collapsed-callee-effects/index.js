function make() {
	console.log("made");
	return { nested: { call() {} } };
}
function dotted() {
	var box = make();
	box.nested.call();
}
function computed() {
	var key = String(console.log("key") || "call");
	make().nested[key]();
}
for (const invoke of [dotted, computed]) invoke();

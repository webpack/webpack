function check(label, run) {
	try {
		console.log(label, run());
	} catch (error) {
		console.log(label, error.name);
	}
}
check("delete", () => delete function (value) { return value / value; }(0));
check("callee", () => (function (value) { return value + "missing"; }("method"))());
check("new", () => new (function (value) { return value + "Constructor"; }("missing"))());
check("tag", () => (function (value) { return value + "Tag"; }("missing"))`raw`);
check("receiver", () => (function (value) { return value + "b"; }("a")).length);
var absent = null;
absent?.((value => value + "never")("not-run"));
console.log("optional-complete");

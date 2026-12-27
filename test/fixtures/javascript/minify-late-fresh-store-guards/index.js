(0, {}).discard = console.log("object");
(0, []).discard = console.log("array");
(0, function () {}).discard = console.log("function");
(0, /x/).discard = console.log("regexp");
var moved = (function () {
	function returned() {}
	return returned;
})();
moved.discard = console.log("moved");
console.log("read", ((0, {}).keep = 7));
console.log("sequence", (((0, {}).discard = 5), 9));
(0, {}).discard = {
	get value() {
		console.log("getter-rhs");
		return 1;
	}
}.value;
console.log("done");

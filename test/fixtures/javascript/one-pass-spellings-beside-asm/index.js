// A program holding asm.js spells the rest of its code as any other.
function Module() {
	"use asm";
	function add(x, y) {
		x = +x;
		y = +y;
		return +(x + y);
	}
	return { add: add };
}
var log = [];
function spelled(o, x) {
	x = x * 2;
	o["key"] = x;
	return [(log.push("before"), 0, x), o["key"] - 1];
}
console.log(Module().add(1, 2), spelled({}, 3).join(), log.join());

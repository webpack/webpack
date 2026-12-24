var list = [read()];
console.log((1 ? list : 0)[0] || 0);
console.log((0 || list)[0] || 0);
console.log((1 && list)[0] && 2);
console.log((1 ? list : 0)[0] ?? 0);
console.log((0 ? 0 : list)[0] ? 1 : 2);
console.log(0 || (1 ? list : 0)[0] || (0 || list)[0]);
console.log((1 ? list : 0).length || 0, (1 ? list : 0)["length"] ? 1 : 2);
if ((1 ? list : 0)[0]) console.log("read");
function first() {
	var own = [read()];
	return (1 ? own : 0)[0] || own;
}
console.log(first());
function read() {
	return Date.now() > 0 ? 5 : 6;
}
var holder = {
	name: "holder",
	who() {
		return this === holder;
	}
};
console.log((1 ? holder.who : 0)(), (0 || holder.who)());

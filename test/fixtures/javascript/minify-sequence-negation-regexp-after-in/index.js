function negationAfterIn(a, b, c, k, x) {
	if ((a(), !b(x in /'x/) ? k() : 0, !c(x in /'x/))) k();
}
var kept = [];
negationAfterIn(
	function () {},
	function () {
		return 0;
	},
	function () {
		return 0;
	},
	function () {
		kept.push("k");
	},
	"q"
);
console.log(kept.join());

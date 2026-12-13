var log = [];
var a = {
	toString: function () {
		log.push("a");
		return "a";
	}
};
var o = {
	valueOf: function () {
		log.push("valueOf");
		return 1;
	}
};
function foo() {
	log.push("foo");
	return o;
}
`x${a}` + true;
false + `y${a}`;
`z${a}` - !0;
(`x${!foo()}` | 1) | 2;
(`y${!foo()}` | 1) | 2;
console.log(log.join());

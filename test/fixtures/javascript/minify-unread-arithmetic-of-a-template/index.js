var log = [];
var a = {};
a[Symbol.toPrimitive] = function () {
	log.push("a");
	return "a";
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

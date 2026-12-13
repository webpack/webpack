var log = [];
var a = {
	toString: function () {
		log.push("a");
		return "a";
	}
};
`x${a}` + true;
false + `y${a}`;
`z${a}` - !0;
console.log(log.join());

function local(value) {
	console.log("local", value);
}
(local(Number.MAX_VALUE), local(Number.MIN_VALUE));
function shadow(Number) {
	(console.log(Number.MAX_VALUE), console.log(Number.MIN_VALUE));
}
shadow({ MAX_VALUE: 7, MIN_VALUE: 3 });
(console["log"](Number.MAX_VALUE), console["log"](Number.MIN_VALUE));
(console.log(Number["MAX_VALUE"]), console.log(Number["MIN_VALUE"]));
(console.log(Number.MIN_VALUE), console.log(Number.MAX_VALUE));
(console.log(Number.MAX_VALUE, 0), console.log(Number.MIN_VALUE, 0));

var log = [];
var n = 3;
function tick() {
	log.push(n);
}
for (; !((tick(), n) && n-- > 1); ) log.push("never");
n = 3;
for (; (tick(), n) && n-- > 1; ) log.push("body");
var a = "FAIL",
	b;
for (; (a = "PASS", --b) && "PASS" == b; );
console.log(log.join(), a, b);

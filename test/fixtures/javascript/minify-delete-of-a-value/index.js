var log = [];
function step(name) {
	log.push(name);
	return name;
}
var o = { a: 1 };
log.push(
	delete (step("binary") + 1),
	delete !step("unary"),
	delete (step("conditional") ? 1 : 2),
	delete step("call"),
	delete new Object(step("new")),
	delete (step("left") && step("right")),
	delete o.a,
	"a" in o
);
console.log(log.join());

var log = [];
function* tested() {
	if (yield 1) return;
	log.push("ran");
}
var generator = tested();
log.push(generator.next().value);
generator.next(0);
if (log.length > 9) throw new Error("unreached");
console.log(log.join());

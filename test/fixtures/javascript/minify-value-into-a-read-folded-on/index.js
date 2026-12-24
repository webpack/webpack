var log = [];
function called() {
	const made = new (class {
		start() {
			return () => log.push(typeof this);
		}
	})();
	const start = made.start();
	start();
}
function summed(value) {
	var square = value * value - value,
		alias = square,
		seven = 7;
	log.push(alias + seven);
}
let proto = {
	get read() {
		return log.push("read");
	}
};
let object = { __proto__: proto };
let unused = log.first;
object.read;
called();
summed(3);
console.log(typeof proto, log.join());

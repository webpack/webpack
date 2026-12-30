// A value making nothing run moves to its one read in the next statement,
// once the edits after printing leave that read alone.
var log = [];
function primitives(flag) {
	try {
		for (var count = 1; false; ) {}
		log.push(count);
	} catch (error) {}
	var text = "tail";
	if (flag) log.push(text);
	var seven = 7;
	log.push(6 + seven, "Y" + seven, seven - 9);
	var bare;
	log.push(bare);
	var first;
	first = 3, log.push(first);
	var counted = 1;
	counted++;
	log.push(counted);
}
function kinds() {
	var made = {};
	var arrow = () => 1;
	var nothing = null;
	var big = 1n;
	var built = new (function () {})();
	log.push(typeof made, typeof arrow, typeof nothing, typeof big, typeof built);
}
function accessors() {
	var held = {
		get value() {
			log.push("get");
			return 5;
		}
	};
	log.push(held.value);
}
function classes() {
	{
		class Plain {}
		log.push(typeof new Plain());
	}
	class Static {
		static made = log.push("static");
	}
	log.push("after static", new Static() instanceof Static);
	class Keyed {
		[log.push("key")]() {}
	}
	log.push("after key", typeof Keyed);
}
function joined(name) {
	var ten = 10;
	return typeof name + "," + ten;
}
primitives(true);
kinds();
accessors();
classes();
console.log(log.join(), joined(1));

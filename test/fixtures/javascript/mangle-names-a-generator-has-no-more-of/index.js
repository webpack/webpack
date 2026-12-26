// A generator giving one name leaves the rest as they are written.
z = 1;
class Counter {
	#z = 1;
	#count = 2;
	read() {
		return eval("this.#z") + this.#count;
	}
}
class Plain {
	#own = 5;
	read() {
		return this.#own;
	}
}
function run(held) {
	outer: for (;;) {
		for (;;) {
			if (held.value) break outer;
		}
	}
	try {
		throw z;
	} catch (error) {
		var error = 2;
		z += error;
	}
	return [held.value, held.zone, z];
}
console.log(new Counter().read(), new Plain().read(), run({ value: 3, zone: 4 }).join());

class First {
	#value = 1;
	#other = 2;
	sum() {
		return this.#value + this.#other;
	}
}
class Second {
	#different = 3;
	read() {
		return this.#different;
	}
	// A nested class reads both, which keep apart.
	nested() {
		return class {
			#inner = 4;
			add(second) {
				return second.#different + this.#inner;
			}
		};
	}
}
class Third {
	#inner = 5;
	read() {
		return this.#inner;
	}
}
// The function reads the outer `#same`, which the class calling it hides.
class Outer {
	#same = 6;
	make() {
		const read = outer => outer.#same;
		return class {
			#same = 7;
			add(outer) {
				return read(outer) * 10 + this.#same;
			}
		};
	}
}
class Evaluated {
	#kept = 8;
	read(code) {
		return eval(code);
	}
}

const second = new Second();
const outer = new Outer();
console.log(new First().sum(), second.read(), new Third().read());
console.log(new (second.nested())().add(second));
console.log(new (outer.make())().add(outer));
console.log(new Evaluated().read("this.#kept"));

const log = (...values) => console.log(...values);
const run = name => {
	log("run", name);
	return name;
};

{
	class Cached {
		static set(x) {
			Cached.value = x;
		}
		static cache = run("static");
	}
	class Keyed {
		set(x) {
			Keyed.value = x;
		}
		[run("key")]() {}
	}
	class Returned {
		static self() {
			return Returned;
		}
		static arrow = () => Returned;
		static cache = run("returned");
	}
}

// What a class runs may reach the class itself: these stay.
{
	class Passed {
		static set(x) {
			Passed.value = x;
		}
		static cache = log(typeof Passed);
	}
	class Derived extends (run("heritage"), Object) {
		static set(x) {
			Derived.value = x;
		}
	}
	class Read {
		static cache = run("read");
	}
	log(typeof Read);
}

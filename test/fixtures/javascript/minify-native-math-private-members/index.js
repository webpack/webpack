class Base {
	constructor(object) { return object; }
}
class Stamp extends Base {
	#PI = 2n;
	#E = 3n;
	#pow = (a, b) => "custom";
	static constants() { return Math.pow(Math.#PI, Math.#E); }
	static method() { return Math.#pow(Math.PI, Math.E); }
}
new Stamp(Math);
try { console.log(Stamp.constants()); } catch (error) { console.log(error.name); }
console.log(Stamp.method());

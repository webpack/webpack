class A {
	["#field"] = 1;
	static ["#static"] = 2;
	["#method"]() {
		return 3;
	}
	get ["#getter"]() {
		return 4;
	}
	["#constructor"] = 5;
	static ["#constructor"]() {
		return 6;
	}
	#own = 7;
	read() {
		return this.#own + this["#field"];
	}
}
var a = new A();
console.log(
	Object.keys(a).join(),
	A["#static"],
	a["#method"](),
	a["#getter"],
	A["#constructor"](),
	a.read()
);

Object.defineProperty(globalThis, "c", {
	set() {},
	get() {
		return { valueOf() { return 2; } };
	}
});
Object.assign(globalThis, { c: -0 });
console.log(1 * c / 1);

globalThis.g = function () {
	globalThis.h = () => console.log("new");
	return 1;
};
globalThis.h = () => console.log("old");
globalThis.run = function () {
	var value = g();
	h({ get x() {}, y: value });
};
globalThis.run();

globalThis.checkName = function () {
	const api = {
		Maker: function () {
			console.log(this.constructor.name);
		}
	};
	new api.Maker();
};
globalThis.checkName();

console.log((function () {
	return "value7" === typeof "value7" && "value7";
})());

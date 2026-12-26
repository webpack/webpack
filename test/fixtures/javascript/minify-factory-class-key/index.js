const counter = () => {
	let total = 0;
	return n => total += n;
};
new (class {
	[counter()]() {}
	constructor() {
		console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(this)).length);
	}
})();
export {};

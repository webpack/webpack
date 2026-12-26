export const observed = (function () {
	let value = 0;
	return () => [value, arguments.length];
})();
export const immutable = (() => {
	const value = 0;
	return amount => value += amount;
})();
export const multiple = (() => {
	let value = 0;
	let other = 2;
	return amount => value += amount + other;
})();
export const publicFactory = () => {
	let value = 0;
	return amount => value += amount;
};
export const publicCounter = publicFactory();
export const reflected = (() => {
	let value = 0;
	return () => eval("value += 1");
})();

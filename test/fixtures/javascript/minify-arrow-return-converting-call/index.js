const truthy = (value) => {
	return Boolean(value);
};
const compared = (value) => {
	return Boolean(value > 1);
};
const object = () => {
	return Boolean({});
};
console.log(truthy(0), truthy("a"), compared(2), compared(0), object());

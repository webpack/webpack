module.exports = {
	value: Object.create(null),
	read: (value) => Object.getPrototypeOf(value)
};

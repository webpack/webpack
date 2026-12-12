class CustomError extends Error {}

module.exports = {
	value: new CustomError("custom"),
	read: (value) => value.constructor.name
};

class Registry extends Map {}

module.exports = {
	value: new Registry(),
	read: (value) => value.constructor.name
};

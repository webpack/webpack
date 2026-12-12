module.exports = {
	value: {
		get thrown() {
			throw new Error("getter");
		}
	},
	read: (value) => Object.keys(value)
};

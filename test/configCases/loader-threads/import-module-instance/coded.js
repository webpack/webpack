module.exports = {
	value: Object.assign(new Error("coded"), { code: "E_CODE" }),
	read: (value) => value.code
};

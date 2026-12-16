define("conditional-require-folding-local", [], function () {
	return 42;
});

let calls = 0;
const bump = () => {
	calls++;
	return true;
};

module.exports = {
	value: require(
		((bump() || true) ? "conditional-require-folding-local" : "missing") + ""
	),
	calls
};

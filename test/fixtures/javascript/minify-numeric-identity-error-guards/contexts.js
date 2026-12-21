function identityOne() {
	return 1;
}
function identityTwo() {
	return 2;
}
function identityZero() {
	return 0;
}
globalThis.numericIdentityContexts = {
	left(value) {
		return value * identityOne() * identityOne();
	},
	mirrored(value) {
		return identityOne() * (identityOne() * value);
	},
	right(value) {
		return value * (identityOne() * identityOne());
	},
	rawOuter(value) {
		return value * identityOne() * 1;
	},
	callOuter(value) {
		return value * 1 * identityOne();
	},
	rawInner(value) {
		return identityOne() * (1 * value);
	},
	constantInput() {
		return identityOne() * 1;
	},
	constantTwo() {
		return identityOne() * 2;
	},
	siblingTwo() {
		return identityOne() * identityTwo();
	},
	publishedTwo(value) {
		return ((value * identityTwo()) / 1) / 1;
	},
	rawTwo(value) {
		return ((value * 2) / 1) / 1;
	},
	outerCall(value) {
		return identityOne() * ((value * identityTwo()) / 1);
	},
	subtraction(value) {
		return value - identityZero() - 0;
	}
};

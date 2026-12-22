globalThis.infinityUnary = function () {
	return -((3 / 0) * 2);
};
globalThis.infinityNative = function () {
	return -Math.max();
};
globalThis.infinityOverflow = function () {
	return -(2 ** 1024);
};
globalThis.infinityRawDivision = function () {
	return -(2 / 0);
};
globalThis.infinityLiteral = function () {
	return -Infinity;
};

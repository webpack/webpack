globalThis.runPureCalls = function (values) {
	const api = { method() {} };
	var first = /*#__PURE__*/ api.method(...values);
	var second = /*#__PURE__*/ api.method(...values);
};
globalThis.runRealCall = function (values) {
	const api = {
		method(iterator) {
			return iterator;
		}
	};
	var unused = /*#__PURE__*/ api.method(...values);
	var read = /*#__PURE__*/ api.method(...values);
	return read;
};
const values = {
	*[Symbol.iterator]() {
		console.log("spread");
		yield 7;
	}
};
globalThis.runPureCalls(values);
console.log(globalThis.runRealCall(values));

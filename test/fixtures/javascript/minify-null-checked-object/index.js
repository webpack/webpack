(function () {
	const object = { value: 42 };
	console.log(object === null || object === void 0 ? void 0 : object.value);
})();
(function () {
	const object = { value: 1 };
	console.log(object == null, object.value);
})();
(function () {
	const object = { value: 2 };
	console.log(object ? object.value : 0);
})();
(function () {
	const object = { value: 4 };
	console.log(object === globalThis, object.value);
})();
(function () {
	const object = {
		value: 5,
		valueOf() {
			this.value = 6;
			return 1;
		}
	};
	console.log(object == 1, object.value);
})();

(function () {
	function effect(label) {
		console.log(label);
		return [1];
	}
	const factory = { make: function () {} };
	/*#__PURE__*/ new factory.make(...effect("statement"));
	const api = { h() {}, H: function () {} };
	var call = /*#__PURE__*/ api.h(...effect("call"));
	var built = /*#__PURE__*/ new api.H(...effect("new"));
	const shape = {
		Point: function (x) {
			this.x = x;
		}
	};
	console.log(new shape.Point(3).x);
	const kept = {
		Make: function () {
			return { made: true };
		}
	};
	console.log(new kept.Make().made);
})();

globalThis.checkPrototype = function () {
	const api = { Point: function () { this.point = true; } };
	let first;
	for (let index = 0; index < 2; index++) {
		const prototype = Object.getPrototypeOf(new api.Point());
		if (index) console.log(first === prototype);
		first = prototype;
	}
};
globalThis.checkPrototype();

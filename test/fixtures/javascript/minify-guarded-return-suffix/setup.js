var index = 0;
["a", "b", "c"].forEach(function (name) {
	Object.defineProperty(globalThis, name, {
		get: function () {
			console.log("get " + name);
			return values[index++ % values.length];
		},
		set: function (value) {
			console.log("set " + name, value);
		}
	});
});

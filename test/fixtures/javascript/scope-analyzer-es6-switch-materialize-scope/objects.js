console.values.ok = {
	valueOf: function () {
		throw Error("unexpected conversion ok");
	}
};
console.values.hello = {
	valueOf: function () {
		throw Error("unexpected conversion hello");
	}
};

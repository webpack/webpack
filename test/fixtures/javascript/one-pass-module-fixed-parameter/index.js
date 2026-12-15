const obj = {
	eq: function (jqLite, index) {
		return index >= 0
			? jqLite(this[index])
			: jqLite(this[this.length + index]);
	}
};
console.log(
	obj.eq(
		function (value) {
			console.log("call", value);
			return value;
		},
		{
			valueOf: function () {
				console.log("convert");
				return 0;
			}
		}
	)
);
function moduleArguments(callback, index) {
	arguments[0] = function () {
		console.log("replacement");
	};
	return index >= 0 ? callback(1) : callback(2);
}
console.log(
	moduleArguments(function (value) {
		console.log("parameter", value);
		return value;
	}, console.index)
);

export { obj, moduleArguments };

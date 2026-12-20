console.items = {
	0: "first",
	1: "last",
	length: 2,
	eq: function (jqLite, index) {
		"use strict";
		return index >= 0
			? jqLite(this[index])
			: jqLite(this[this.length + index]);
	}
};
console.log(
	console.items.eq(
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

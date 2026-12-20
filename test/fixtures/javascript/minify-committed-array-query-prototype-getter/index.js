Object.defineProperty(Array.prototype, "1", {
	get: function () {
		console.log("get");
		return 9;
	},
	configurable: true
});
var list = [4, , 5];
console.log([...list, 2][1]);
delete Array.prototype[1];

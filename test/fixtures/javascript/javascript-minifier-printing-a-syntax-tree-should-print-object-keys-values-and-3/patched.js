var join = Array.prototype.join;
Array.prototype.join = function (separator) {
	return "patched:" + separator;
};
console.log("join", Object.keys({ ...{ a: 1 } }).join("|"));
Array.prototype.join = join;
var keys = Object.keys;
Object.keys = function (value) {
	console.log("own-keys", value.a);
	return ["custom"];
};
console.log("keys", Object.keys({ ...{ a: 2 } }).join());
Object.keys = keys;
var descriptor = Object.getOwnPropertyDescriptor(Array.prototype, "0");
Object.defineProperty(Array.prototype, "0", {
	configurable: true,
	get: function () {
		return "inherited";
	}
});
var hole = [,].join();
if (descriptor) Object.defineProperty(Array.prototype, "0", descriptor);
else delete Array.prototype[0];
console.log("hole", hole);

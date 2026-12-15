const iterate = Array.prototype[Symbol.iterator];
try {
	Array.prototype[Symbol.iterator] = function* () {
		yield "custom";
	};
	console.log(((value) => value)(...[1]));
} finally {
	Array.prototype[Symbol.iterator] = iterate;
}

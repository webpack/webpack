var saved = Array.prototype[Symbol.iterator];
Array.prototype[Symbol.iterator] = function () {
	return {
		next: function () {
			console.log("next");
			throw Error("stop");
		}
	};
};
try {
	var list = [4, 5];
	console.log([...list, 2][1]);
} catch (error) {
	console.log(error.name);
}
Array.prototype[Symbol.iterator] = saved;

function catches() {
	try {
		throw 0;
	} catch (value) {
		while (0) {
			try {
				throw 1;
			} catch (value) {
				var value;
			}
		}
		value = 2;
		console.log(value);
	}
	return value;
}
console.log(catches());
function liveLoop(flag) {
	try {
		throw 0;
	} catch (value) {
		while (flag()) {
			var value = 3;
			console.log(value);
			break;
		}
		value = 2;
		console.log(value);
	}
	return value;
}
console.log(liveLoop(() => true));

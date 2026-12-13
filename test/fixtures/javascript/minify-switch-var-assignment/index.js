function pick(key) {
	var value;
	switch (key) {
		case 1:
			value = key + 10;
			break;
		case 2:
			value = key + 20;
			break;
		default:
			value = key + 30;
	}
	return value;
}
function shadow(key) {
	var value;
	switch (key) {
		case 1:
			value = key;
			break;
		default:
			let value = key;
			return value;
	}
	return value;
}
globalThis.shadow = shadow;
console.log(pick(1), pick(2), pick(0), globalThis.shadow(0));

function expected() {
	try {
		1n * 1;
	} catch (error) {
		return error.message;
	}
}
function multiply(value) {
	try {
		value * 1;
	} catch (error) {
		return error.message;
	}
}
function reverse(value) {
	try {
		1 * value;
	} catch (error) {
		return error.message;
	}
}
function divide(value) {
	try {
		value / 1;
	} catch (error) {
		return error.message;
	}
}
function subtract(value) {
	try {
		value - 0;
	} catch (error) {
		return error.message;
	}
}
function knownNumber(value) {
	try {
		(value >>> 0) * 1;
		return "number";
	} catch (error) {
		return error.message;
	}
}
function converted(value) {
	try {
		value >>> 0;
		return "number";
	} catch (error) {
		return error.message;
	}
}
console.log(
	multiply(1n) === expected(),
	reverse(1n) === expected(),
	divide(1n) === expected(),
	subtract(1n) === expected()
);
console.log(multiply(2), reverse(2), divide(2), subtract(2));
console.log(knownNumber(2), knownNumber(1n) === converted(1n));

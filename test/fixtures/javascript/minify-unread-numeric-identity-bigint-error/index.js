function expectedMultiply() {
	try {
		1n * 1;
	} catch (error) {
		return error.message;
	}
}
function expectedReverse() {
	try {
		1 * 1n;
	} catch (error) {
		return error.message;
	}
}
function expectedDivide() {
	try {
		1n / 1;
	} catch (error) {
		return error.message;
	}
}
function expectedSubtract() {
	try {
		1n - 0;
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
	multiply(1n) === expectedMultiply(),
	reverse(1n) === expectedReverse(),
	divide(1n) === expectedDivide(),
	subtract(1n) === expectedSubtract()
);
console.log(multiply(2), reverse(2), divide(2), subtract(2));
console.log(knownNumber(2), knownNumber(1n) === converted(1n));

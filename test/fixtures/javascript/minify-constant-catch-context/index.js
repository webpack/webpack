function receiver() {
	var result;
	try { throw 0; } catch (value) {
		value = function() { return this; };
		result = value() === globalThis;
	}
	return result;
}
function deleted() {
	var result;
	try { throw 0; } catch (value) {
		result = delete value;
	}
	return result;
}
console.log(receiver(), deleted());

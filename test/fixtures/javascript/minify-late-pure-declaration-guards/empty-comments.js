/*! retained declaration */
function retained(argument) {}
function call(argument) {
	/*! retained inner declaration */
	function inner(value) {}
	inner(argument);
	return argument;
}
console.log(call(9), retained.length);

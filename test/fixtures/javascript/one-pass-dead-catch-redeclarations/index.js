console.raise = function () { throw "caught"; };
function nested() {
	try { console.raise(); } catch (error) {
		if (0) {
			try { console.raise(); } catch (error) { var error; }
		}
		return error;
	}
}
function bare() {
	try { console.raise(); } catch (error) {
		if (0) { var error; }
	}
}
console.runCaught = nested;
console.log("nested", console.runCaught());
console.runCaught = bare;
console.log("bare", console.runCaught());
delete console.raise;
delete console.runCaught;

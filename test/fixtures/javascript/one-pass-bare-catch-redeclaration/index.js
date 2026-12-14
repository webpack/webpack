function unused() {
	try {
		throw 1;
	} catch (error) {
		var error;
		var error;
	}
}
function readParameter() {
	try {
		throw 2;
	} catch (error) {
		var error;
		var error;
		console.log(error);
	}
}
function readHoisted() {
	try {
		throw 3;
	} catch (error) {
		var error;
	}
	console.log(typeof error, error);
}
unused();
readParameter();
readHoisted();

class Thing {
	["method"]() {
		return 1;
	}
}
try {
	(new Thing).missing();
} catch (error) {
	console.log(error.message);
}

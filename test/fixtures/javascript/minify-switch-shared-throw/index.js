function run(value) {
	switch (value) {
		case 1:
			throw value;
		default:
			value = 3;
	}
	throw value;
}
try {
	run(1);
} catch (error) {
	console.log(error);
}
try {
	run(2);
} catch (error) {
	console.log(error);
}

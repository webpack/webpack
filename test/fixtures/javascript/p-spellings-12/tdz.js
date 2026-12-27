try {
	before(1);
} catch (error) {
	console.log(error.name);
}
let before = (value) => value + 1;
console.log(before(2));
switch (1) {
	case 0:
		let skipped = (value) => value + 4;
	case 1:
		try {
			console.log(skipped(3));
		} catch (error) {
			console.log(error.name);
		}
}
var holder = function (value = later) {
	let later = 7;
	return value;
};
try {
	holder();
} catch (error) {
	console.log(error.name);
}

const forward = (value) => value;
try {
	console.log(forward((value) => value + 1)?.(1n));
} catch (error) {
	console.log(error.name, error.message);
}
console.log(forward((value) => value + 1n)?.(1n));
console.log(forward((value) => value + 1)?.(Object(1)));

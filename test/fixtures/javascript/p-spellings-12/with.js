var scalar = (value) => value + 1;
with ({ scalar: (value) => value + 5 }) {
	console.log(scalar(2));
}
console.log(scalar(2));

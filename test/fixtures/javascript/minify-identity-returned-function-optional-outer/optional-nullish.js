const forward = (value) => value;
let count = 0;
console.log(
	forward(null)?.(++count),
	forward((value) => value + 1)?.(2),
	count
);

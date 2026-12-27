function report(value) {
	while (value < 1) value++;
	console.log(`before ${value}`);
	console.log(`after ${++value}`);
	return { value };
}
console.log(report(2), report(0));

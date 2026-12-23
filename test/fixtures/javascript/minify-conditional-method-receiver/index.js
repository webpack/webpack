function run(receiver, value) {
	receiver = receiver == null ? Math : receiver;
	var result = receiver.abs(value);
	while (result < 5) result += receiver.abs(2);
	return result;
}
console.log(run(null, -3));
console.log(run({ factor: 2, abs(x) { return this.factor * x; } }, 4));

var log = [];
function format(options) {
	log.push(JSON.stringify(options));
	return options;
}
// Each object of constants moves into its one read, past the others.
function formatters() {
	var dayOptions = { day: "numeric" },
		monthOptions = { month: "long" },
		day = format(dayOptions),
		month = format(monthOptions);
	return [day, month];
}
// Read twice, or by a value that is no constant, it stays.
function kept(value) {
	var shared = { year: "numeric" },
		other = { value: value },
		first = format(shared),
		second = format(shared),
		third = format(other);
	return first === second && third.value === value;
}
console.log(formatters().length, kept(1), log.join());

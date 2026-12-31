const last = (value) => {
	console.log("after");
};
const run = (call) => {
	var value = call();
	const kept = value || value;
	last(1);
	return kept;
};
console.log(
	run(() => "value"),
	run(() => console.log("before"))
);
